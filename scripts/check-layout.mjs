#!/usr/bin/env node
/**
 * Responsive layout gate for the docs site.
 *
 * Opens every /docs/* page on the built site in headless Chrome at 1280, 1440,
 * 1920 and 390 CSS px (mobile) and fails if:
 *   - any content element (tables, code blocks, callouts, images, text blocks,
 *     scroll containers) overlaps the "On this page" column or the sidebar,
 *   - any element overflows the content column or the page horizontally,
 *   - scrollable content is clipped by an overflow-hidden container, or
 *   - the "On this page" column does not have a solid (opaque) background.
 *
 * Usage:
 *   npm run check:layout                 # starts the built site on a free port
 *   node scripts/check-layout.mjs --base-url http://127.0.0.1:3000
 *   node scripts/check-layout.mjs --only commands   # debug a single route
 *
 * Requires a production build (.next) and Node 22+ (global WebSocket). Chrome
 * is auto-detected (CHROME_PATH overrides).
 */
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const docsRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const argValue = (name) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] ?? null : null;
};
const explicitBase = argValue("--base-url");
const only = argValue("--only");

const VIEWPORTS = [
  { name: "desktop-1280", width: 1280, height: 900 },
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "desktop-1920", width: 1920, height: 1080 },
  { name: "mobile-390", width: 390, height: 844 },
];

const routes = readdirSync(path.join(docsRoot, "app/docs"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(path.join(docsRoot, "app/docs", entry.name, "page.tsx")))
  .map((entry) => `/docs/${entry.name}`)
  .filter((route) => !only || route.includes(only))
  .sort();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function getFreePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

async function waitForHttp(url, timeoutMs, label, onFailMessage) {
  const deadline = Date.now() + timeoutMs;
  let lastError = null;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
      lastError = new Error(`HTTP ${response.status}`);
    } catch (error) {
      lastError = error;
    }
    await sleep(250);
  }
  throw new Error(`${label} did not become ready at ${url} (${lastError?.message || "timeout"})${onFailMessage ? `\n${onFailMessage()}` : ""}`);
}

function stopProcess(child) {
  if (!child || child.exitCode !== null) return;
  try {
    child.kill();
  } catch {
    // ignore
  }
  if (process.platform === "win32" && child.pid) {
    try {
      spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    } catch {
      // ignore
    }
  }
}

function findBrowser() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  const candidates = [
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    path.join(process.env.LOCALAPPDATA || "", "Google/Chrome/Application/chrome.exe"),
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/snap/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
  ].filter(Boolean);
  return candidates.find((candidate) => existsSync(candidate)) || null;
}

async function startDocsServer() {
  if (explicitBase) {
    const baseUrl = explicitBase.replace(/\/+$/, "");
    await waitForHttp(`${baseUrl}/docs/changelog`, 15000, "Docs server");
    return { baseUrl, stop: async () => {} };
  }
  const nextBin = path.join(docsRoot, "node_modules", "next", "dist", "bin", "next");
  if (!existsSync(nextBin)) throw new Error(`Next.js CLI not found at ${nextBin}; run npm install in docs/`);
  if (!existsSync(path.join(docsRoot, ".next", "BUILD_ID"))) {
    throw new Error("No production build found in docs/.next; run `npm run build` before `npm run check:layout`.");
  }
  const port = await getFreePort();
  let output = "";
  const child = spawn(process.execPath, [nextBin, "start", "-p", String(port)], {
    cwd: docsRoot,
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout.on("data", (chunk) => { output = (output + chunk).slice(-4000); });
  child.stderr.on("data", (chunk) => { output = (output + chunk).slice(-4000); });
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await waitForHttp(`${baseUrl}/docs/changelog`, 45000, "Docs server", () => output);
  } catch (error) {
    stopProcess(child);
    throw error;
  }
  return { baseUrl, stop: async () => stopProcess(child) };
}

function connectCdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map();
    let seq = 0;
    let loadResolvers = [];
    ws.onopen = () => {
      resolve({
        send(method, params = {}) {
          return new Promise((res, rej) => {
            const id = ++seq;
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        waitForLoad(timeoutMs = 20000) {
          return new Promise((res, rej) => {
            const timer = setTimeout(() => rej(new Error("Page load timed out")), timeoutMs);
            loadResolvers.push(() => {
              clearTimeout(timer);
              res();
            });
          });
        },
        close() {
          try { ws.close(); } catch { /* ignore */ }
        },
      });
    };
    ws.onerror = (error) => reject(new Error(`CDP WebSocket error: ${error?.message || "failed to connect"}`));
    ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      if (message.id && pending.has(message.id)) {
        const { res, rej } = pending.get(message.id);
        pending.delete(message.id);
        if (message.error) rej(new Error(JSON.stringify(message.error)));
        else res(message.result);
      } else if (message.method === "Page.loadEventFired") {
        const resolvers = loadResolvers;
        loadResolvers = [];
        for (const resolve of resolvers) resolve();
      }
    };
  });
}

async function startChrome() {
  if (typeof WebSocket === "undefined") {
    throw new Error("check-layout needs Node 22+ (global WebSocket) or a newer runtime.");
  }
  const browser = findBrowser();
  if (!browser) {
    throw new Error("No Chrome/Chromium/Edge found. Set CHROME_PATH to a headless-capable browser binary.");
  }
  const port = await getFreePort();
  const userDataDir = mkdtempSync(path.join(os.tmpdir(), "ez-docs-layout-"));
  const child = spawn(browser, [
    "--headless=new",
    "--no-sandbox",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "about:blank",
  ], { stdio: "ignore" });
  let failed = false;
  try {
    await waitForHttp(`http://127.0.0.1:${port}/json/version`, 20000, "Chrome DevTools");
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    const pageTarget = targets.find((target) => target.type === "page");
    if (!pageTarget) throw new Error("Chrome did not expose a page target");
    const cdp = await connectCdp(pageTarget.webSocketDebuggerUrl);
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    const evaluate = async (expression) => {
      const result = await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) {
        throw new Error(`Page evaluation failed: ${JSON.stringify(result.exceptionDetails).slice(0, 500)}`);
      }
      return result.result.value;
    };
    const setViewport = async (viewport) => {
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width: viewport.width,
        height: viewport.height,
        deviceScaleFactor: 1,
        mobile: false,
      });
    };
    const navigate = async (url) => {
      const loaded = cdp.waitForLoad();
      await cdp.send("Page.navigate", { url });
      await loaded.catch(() => {});
      await sleep(300);
    };
    return {
      evaluate,
      setViewport,
      navigate,
      close: async () => {
        cdp.close();
      },
      stop: async () => {
        stopProcess(child);
        await sleep(150);
        try { rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch { /* best effort */ }
      },
    };
  } catch (error) {
    failed = true;
    stopProcess(child);
    throw error;
  } finally {
    if (failed) {
      try { rmSync(userDataDir, { recursive: true, force: true, maxRetries: 2, retryDelay: 100 }); } catch { /* ignore */ }
    }
  }
}

const LAYOUT_CHECK = `(() => {
  const violations = [];
  const vw = window.innerWidth;
  const round = (n) => Math.round(n * 10) / 10;
  const describe = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName.toLowerCase(),
      cls: typeof el.className === "string" ? el.className.slice(0, 80) : "",
      text: (el.textContent || "").replace(/\\s+/g, " ").trim().slice(0, 60),
      rect: { left: round(r.left), right: round(r.right), top: round(r.top), width: round(r.width), height: round(r.height) },
    };
  };
  const add = (kind, el, extra) => {
    if (violations.length >= 40) return;
    violations.push({ kind, element: describe(el), ...extra });
  };

  const html = document.documentElement;
  const body = document.body;
  const pageWidth = Math.max(html.scrollWidth, body.scrollWidth);
  if (pageWidth > vw + 1) add("page-overflow", null, { scrollWidth: pageWidth, innerWidth: vw });

  const root = document.querySelector("main article .doc-content") || document.querySelector("main article");
  if (!root) {
    add("missing-content", null, {});
    return violations;
  }
  const rootRect = root.getBoundingClientRect();

  // "On this page" column and its sticky, opaque-background container.
  let toc = null;
  const tocNav = document.querySelector('nav[aria-label="On this page"]');
  if (tocNav) {
    const sticky = tocNav.parentElement || tocNav;
    const stickyStyle = getComputedStyle(sticky);
    const stickyRect = sticky.getBoundingClientRect();
    if (stickyRect.width > 0 && stickyStyle.display !== "none" && stickyStyle.visibility !== "hidden") {
      toc = { left: stickyRect.left, right: stickyRect.right };
      const bg = stickyStyle.backgroundColor;
      let alpha = 1;
      const rgb = bg.match(/rgba?\\(([^)]+)\\)/);
      if (rgb) {
        const parts = rgb[1].split(/[,\\s/]+/).filter(Boolean);
        if (parts.length >= 4) alpha = Number(parts[3]);
      } else if (bg === "transparent" || bg === "rgba(0, 0, 0, 0)") {
        alpha = 0;
      }
      if (!(alpha >= 0.99)) add("toc-transparent", sticky, { background: bg, alpha });
      if (stickyRect.right > vw + 1 || stickyRect.left < -1) add("toc-page-overflow", sticky, { innerWidth: vw });
    }
  }

  // Fixed docs sidebar (hidden on small screens).
  let sidebar = null;
  for (const el of document.querySelectorAll("aside")) {
    const style = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    if (style.position === "fixed" && style.display !== "none" && style.visibility !== "hidden" && rect.width > 0) {
      sidebar = { left: rect.left, right: rect.right };
      break;
    }
  }

  const visible = (el) => {
    const style = getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 || rect.height > 0;
  };
  const nearestScroller = (el) => {
    let parent = el.parentElement;
    while (parent && parent !== root) {
      const ox = getComputedStyle(parent).overflowX;
      if (ox === "auto" || ox === "scroll" || ox === "hidden" || ox === "clip") return parent;
      parent = parent.parentElement;
    }
    return null;
  };
  const boxProblems = (el) => {
    const rect = el.getBoundingClientRect();
    const problems = [];
    if (rect.right > rootRect.right + 1.5) problems.push("beyond content right");
    if (rect.left < rootRect.left - 1.5) problems.push("beyond content left");
    if (toc && rect.left < toc.right && rect.right > toc.left - 1) problems.push("under On this page column");
    if (sidebar && rect.left < sidebar.right - 1 && rect.right > sidebar.left) problems.push("under sidebar");
    return problems;
  };

  const mediaTags = new Set(["IMG", "SVG", "CANVAS", "VIDEO", "IFRAME", "HR", "TABLE", "PRE"]);
  const textBlockTags = new Set(["P", "LI", "TD", "TH", "H1", "H2", "H3", "H4", "H5", "H6", "DD", "DT", "BLOCKQUOTE", "FIGCAPTION"]);
  const checkedScrollers = new Set();
  const flagged = new Set();
  const elements = [root, ...root.querySelectorAll("*")];
  for (const el of elements) {
    if (el !== root && el.closest('[aria-hidden="true"]')) continue;
    if (["SCRIPT", "STYLE", "LINK", "META", "BR", "WBR", "NOSCRIPT", "TEMPLATE"].includes(el.tagName)) continue;
    const hasText = (el.textContent || "").trim().length > 0;
    if (el !== root && el.children.length === 0 && !hasText && !mediaTags.has(el.tagName)) continue;
    if (!visible(el)) continue;
    const holder = el === root ? null : nearestScroller(el);
    if (holder) {
      if (!checkedScrollers.has(holder)) {
        checkedScrollers.add(holder);
        const style = getComputedStyle(holder);
        const problems = boxProblems(holder);
        if (problems.length) { add("container-overflow", holder, { problems }); flagged.add(holder); }
        if (style.overflowX === "hidden" && holder.scrollWidth > holder.clientWidth + 2) {
          add("content-clipped", holder, { scrollWidth: holder.scrollWidth, clientWidth: holder.clientWidth, hint: "use overflow-x: auto so the content scrolls instead of being cut off" });
          flagged.add(holder);
        }
      }
      continue;
    }
    const problems = boxProblems(el);
    if (problems.length) {
      add(el === root ? "content-column-overflow" : "content-overflow", el, { problems });
      flagged.add(el);
    }
  }
  // Plain text / inline content that paints beyond its own block box (e.g. unbroken text)
  // only when no child element was already flagged for the overflow.
  for (const el of elements) {
    if (!textBlockTags.has(el.tagName)) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    if (!visible(el) || nearestScroller(el)) continue;
    const style = getComputedStyle(el);
    if (style.overflowX !== "visible" || el.clientWidth <= 0) continue;
    if (el.scrollWidth <= el.clientWidth + 2) continue;
    let covered = false;
    for (const child of flagged) {
      if (el.contains(child)) { covered = true; break; }
    }
    if (!covered) add("content-ink-overflow", el, { scrollWidth: el.scrollWidth, clientWidth: el.clientWidth });
  }

  const seen = new Set();
  return violations.filter((violation) => {
    const key = [violation.kind, violation.element?.tag, violation.element?.cls, violation.element?.text, JSON.stringify(violation.problems || "")].join("|");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
})()`;

async function main() {
  if (routes.length === 0) throw new Error(`No docs pages found under app/docs${only ? ` matching "${only}"` : ""}`);
  console.log(`[layout] ${routes.length} pages × ${VIEWPORTS.length} viewports (${VIEWPORTS.map((v) => v.width).join(", ")} px)`);
  let server = null;
  let chrome = null;
  const failures = [];
  try {
    server = await startDocsServer();
    chrome = await startChrome();
    for (const viewport of VIEWPORTS) {
      await chrome.setViewport(viewport);
      for (const route of routes) {
        await chrome.navigate(`${server.baseUrl}${route}`);
        const violations = await chrome.evaluate(LAYOUT_CHECK);
        if (violations.length) {
          failures.push({ route, viewport: viewport.name, violations });
          console.log(`[layout] FAIL ${route} @ ${viewport.name}: ${violations.length} violation(s)`);
          for (const violation of violations.slice(0, 6)) {
            const el = violation.element;
            console.log(`  - ${violation.kind}${el ? ` <${el.tag}> ${el.cls ? "." + el.cls.slice(0, 40) : ""} ${el.rect ? `[${el.rect.left}..${el.rect.right}]` : ""} "${el.text}"` : ""} ${violation.problems ? violation.problems.join(", ") : ""}${violation.scrollWidth ? ` scrollWidth=${violation.scrollWidth} clientWidth=${violation.clientWidth}` : ""}${violation.innerWidth ? ` page=${violation.scrollWidth} viewport=${violation.innerWidth}` : ""}${violation.background ? ` bg=${violation.background}` : ""}`.trimEnd());
          }
          if (violations.length > 6) console.log(`  … and ${violations.length - 6} more`);
        }
      }
      console.log(`[layout] ${viewport.name} done`);
    }
  } finally {
    if (chrome) await chrome.stop();
    if (server) await server.stop();
  }
  if (failures.length) {
    console.error(`\n[layout] FAILED: ${failures.reduce((n, f) => n + f.violations.length, 0)} violation(s) across ${failures.length} page/viewport combination(s).`);
    process.exitCode = 1;
    return;
  }
  console.log(`[layout] PASS: ${routes.length} pages × ${VIEWPORTS.length} viewports — no overlaps, no clipped content, no page overflow.`);
}

main().catch((error) => {
  console.error(`[layout] ${error?.message || error}`);
  process.exitCode = 1;
});
