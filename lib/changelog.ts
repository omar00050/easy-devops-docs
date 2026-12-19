/**
 * Pure changelog parser and a small, safe markdown renderer.
 *
 * No Node or React imports here: this module can be used from server or
 * client components.
 */

export interface ChangelogSection {
  title: string;
  markdown: string;
}

export interface ChangelogRelease {
  version: string;
  date: string | null;
  anchor: string;
  intro: string;
  sections: ChangelogSection[];
}

const VERSION_LABEL_RE = /^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.-]+)?$/;
const RELEASE_HEADING_RE = /^## \[([^\]]+)\][ \t]*(?:—[ \t]*(.+?))?[ \t]*$/;
const SECTION_HEADING_RE = /^###[ \t]+(.+?)[ \t]*$/;

export function versionAnchor(version: string): string {
  return version.replace(/[^0-9A-Za-z]+/g, "-").replace(/^-+|-+$/g, "");
}

function numericVersionParts(version: string): [number, number, number] {
  const match = /^(\d+)\.(\d+)\.(\d+)/.exec(version);
  if (!match) return [0, 0, 0];
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

function compareVersionsDesc(a: ChangelogRelease, b: ChangelogRelease): number {
  const pa = numericVersionParts(a.version);
  const pb = numericVersionParts(b.version);
  for (let i = 0; i < 3; i++) {
    if (pa[i] !== pb[i]) return pb[i] - pa[i];
  }
  return 0;
}

export function parseChangelog(source: string): ChangelogRelease[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const releases: ChangelogRelease[] = [];

  let current: { label: string; date: string | null; body: string[] } | null = null;

  const finishBlock = () => {
    if (!current) return;
    const block = current;
    current = null;

    if (!VERSION_LABEL_RE.test(block.label)) return;

    const body = block.body.slice();
    while (body.length > 0 && body[0].trim() === "") body.shift();
    while (body.length > 0) {
      const last = body[body.length - 1].trim();
      if (last === "" || last === "---") body.pop();
      else break;
    }

    const introLines: string[] = [];
    const sections: ChangelogSection[] = [];
    let section: { title: string; lines: string[] } | null = null;

    for (const line of body) {
      const sectionHeading = SECTION_HEADING_RE.exec(line);
      if (sectionHeading) {
        if (section) {
          sections.push({ title: section.title, markdown: section.lines.join("\n").trim() });
        }
        section = { title: sectionHeading[1].trim(), lines: [] };
        continue;
      }
      if (section) section.lines.push(line);
      else introLines.push(line);
    }
    if (section) {
      sections.push({ title: section.title, markdown: section.lines.join("\n").trim() });
    }

    releases.push({
      version: block.label,
      date: block.date,
      anchor: versionAnchor(block.label),
      intro: introLines.join("\n").trim(),
      sections,
    });
  };

  for (const line of lines) {
    const heading = RELEASE_HEADING_RE.exec(line);
    if (heading) {
      finishBlock();
      current = {
        label: heading[1].trim(),
        date: heading[2]?.trim() || null,
        body: [],
      };
      continue;
    }
    if (current) current.body.push(line);
  }
  finishBlock();

  releases.sort(compareVersionsDesc);
  return releases;
}

export function latestVersion(releases: ChangelogRelease[]): string {
  if (releases.length === 0) {
    throw new Error("Cannot determine the latest changelog version: no releases were found.");
  }
  const sorted = releases.slice().sort(compareVersionsDesc);
  return sorted[0].version;
}

/* ── Safe inline markdown ── */

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function countRun(input: string, start: number, char: string): number {
  let count = 0;
  while (input[start + count] === char) count++;
  return count;
}

function findClosingTicks(input: string, from: number, length: number): number {
  let i = from;
  while (i < input.length) {
    if (input[i] === "`") {
      const run = countRun(input, i, "`");
      if (run === length) return i;
      i += run;
    } else {
      i++;
    }
  }
  return -1;
}

function skipCodeSpan(input: string, index: number): number {
  const run = countRun(input, index, "`");
  const close = findClosingTicks(input, index + run, run);
  return close === -1 ? index + run : close + run;
}

function findClosingDoubleStar(input: string, from: number): number {
  let i = from;
  while (i < input.length) {
    if (input[i] === "`") {
      i = skipCodeSpan(input, i);
      continue;
    }
    if (input[i] === "*" && input[i + 1] === "*") return i;
    i++;
  }
  return -1;
}

function findClosingSingleStar(input: string, from: number): number {
  let i = from;
  while (i < input.length) {
    if (input[i] === "`") {
      i = skipCodeSpan(input, i);
      continue;
    }
    if (input[i] === "*") {
      if (input[i + 1] === "*") {
        const close = findClosingDoubleStar(input, i + 2);
        i = close === -1 ? i + 2 : close + 2;
        continue;
      }
      return i;
    }
    i++;
  }
  return -1;
}

function isSafeUrl(url: string): boolean {
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("mailto:") ||
    url.startsWith("/")
  );
}

function renderInline(input: string): string {
  let html = "";
  let i = 0;

  while (i < input.length) {
    const char = input[i];

    if (char === "`") {
      const run = countRun(input, i, "`");
      const close = findClosingTicks(input, i + run, run);
      if (close === -1) {
        html += "`".repeat(run);
        i += run;
        continue;
      }
      const code = input.slice(i + run, close);
      html += `<code>${escapeHtml(code)}</code>`;
      i = close + run;
      continue;
    }

    if (char === "[") {
      const match = /^\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/.exec(input.slice(i));
      if (match) {
        const label = renderInline(match[1]);
        if (isSafeUrl(match[2])) {
          html += `<a href="${escapeHtml(match[2])}" target="_blank" rel="noopener noreferrer">${label}</a>`;
        } else {
          html += label;
        }
        i += match[0].length;
        continue;
      }
    }

    if (char === "*") {
      if (input[i + 1] === "*") {
        const close = findClosingDoubleStar(input, i + 2);
        if (close !== -1 && close > i + 2) {
          const inner = renderInline(input.slice(i + 2, close));
          html += `<strong>${inner}</strong>`;
          i = close + 2;
          continue;
        }
        html += "**";
        i += 2;
        continue;
      }

      const close = findClosingSingleStar(input, i + 1);
      if (close !== -1 && close > i + 1 && input[i + 1] !== " " && input[close - 1] !== " ") {
        const inner = renderInline(input.slice(i + 1, close));
        html += `<em>${inner}</em>`;
        i = close + 1;
        continue;
      }
      html += "*";
      i++;
      continue;
    }

    let end = i + 1;
    while (end < input.length) {
      const next = input[end];
      if (next === "`" || next === "[" || next === "*") break;
      end++;
    }
    html += escapeHtml(input.slice(i, end));
    i = end;
  }

  return html;
}

/* ── Block markdown ── */

const FENCE_OPEN_RE = /^([ \t]*)(`{3,})([^`]*)$/;
const HEADING_RE = /^(#{1,6})[ \t]+(.+?)[ \t]*$/;
const THEMATIC_BREAK_RE = /^[ \t]*---[ \t]*$/;
const BLOCKQUOTE_RE = /^[ \t]*>[ \t]?(.*)$/;
const CALLOUT_MARKER_RE = /^\[!(NOTE|WARNING|IMPORTANT|TIP|CAUTION)\][ \t]*$/i;

interface ListMarker {
  indent: number;
  ordered: boolean;
  content: string;
  contentIndent: number;
}

function leadingWhitespaceLength(line: string): number {
  const match = /^[ \t]*/.exec(line);
  return match ? match[0].length : 0;
}

function removeIndent(line: string, count: number): string {
  let removed = 0;
  let index = 0;
  while (index < line.length && removed < count && (line[index] === " " || line[index] === "\t")) {
    index++;
    removed++;
  }
  return line.slice(index);
}

function getListMarker(line: string): ListMarker | null {
  const unordered = /^([ \t]*)([-*+])([ \t]+)(.*)$/.exec(line);
  if (unordered) {
    const indent = unordered[1].length;
    return {
      indent,
      ordered: false,
      content: unordered[4],
      contentIndent: indent + unordered[2].length + unordered[3].length,
    };
  }

  const ordered = /^([ \t]*)(\d+\.)([ \t]+)(.*)$/.exec(line);
  if (ordered) {
    const indent = ordered[1].length;
    return {
      indent,
      ordered: true,
      content: ordered[4],
      contentIndent: indent + ordered[2].length + ordered[3].length,
    };
  }

  return null;
}

function splitTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);

  const cells: string[] = [];
  let current = "";
  let codeTicks = 0;

  for (let i = 0; i < trimmed.length; i++) {
    const char = trimmed[i];
    if (char === "\\" && trimmed[i + 1] === "|" && codeTicks === 0) {
      current += "|";
      i++;
      continue;
    }
    if (char === "`") {
      let run = 1;
      while (trimmed[i + run] === "`") run++;
      if (codeTicks === 0) codeTicks = run;
      else if (codeTicks === run) codeTicks = 0;
      current += trimmed.slice(i, i + run);
      i += run - 1;
      continue;
    }
    if (char === "|" && codeTicks === 0) {
      cells.push(current.trim());
      current = "";
      continue;
    }
    current += char;
  }
  cells.push(current.trim());
  return cells;
}

function isTableSeparator(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|") || !trimmed.includes("-")) return false;
  const cells = splitTableRow(trimmed);
  return cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell));
}

function isTableStart(lines: string[], index: number): boolean {
  const header = lines[index];
  const separator = lines[index + 1];
  if (!header || !separator) return false;
  if (!header.includes("|")) return false;
  return isTableSeparator(separator);
}

function readFencedCode(
  lines: string[],
  start: number,
  open: RegExpExecArray,
): { html: string; next: number } {
  const fenceLength = open[2].length;
  const info = open[3].trim();
  const language = info.split(/\s+/)[0] ?? "";
  const codeLines: string[] = [];
  let i = start + 1;

  while (i < lines.length) {
    const line = lines[i];
    const close = /^[ \t]*(`{3,})[ \t]*$/.exec(line);
    if (close && close[1].length >= fenceLength) {
      i++;
      break;
    }
    codeLines.push(line);
    i++;
  }

  let commonIndent: number | null = null;
  for (const codeLine of codeLines) {
    if (codeLine.trim() === "") continue;
    const indent = leadingWhitespaceLength(codeLine);
    if (commonIndent === null || indent < commonIndent) commonIndent = indent;
    if (commonIndent === 0) break;
  }
  const strip = commonIndent ?? 0;
  const code = codeLines
    .map((codeLine) => (strip > 0 ? removeIndent(codeLine, strip) : codeLine))
    .join("\n");

  const languageClass = language ? ` class="language-${escapeHtml(language)}"` : "";
  return {
    html: `<pre><code${languageClass}>${escapeHtml(code)}</code></pre>`,
    next: i,
  };
}

function readTable(lines: string[], start: number): { html: string; next: number } {
  const headerCells = splitTableRow(lines[start]);
  const headerHtml = headerCells.map((cell) => `<th>${renderInline(cell)}</th>`).join("");
  const bodyRows: string[] = [];
  let i = start + 2;

  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === "" || !line.includes("|")) break;
    if (FENCE_OPEN_RE.test(line) || HEADING_RE.test(line) || THEMATIC_BREAK_RE.test(line)) break;
    const cells = splitTableRow(line);
    bodyRows.push(`<tr>${cells.map((cell) => `<td>${renderInline(cell)}</td>`).join("")}</tr>`);
    i++;
  }

  return {
    html: `<table><thead><tr>${headerHtml}</tr></thead><tbody>${bodyRows.join("")}</tbody></table>`,
    next: i,
  };
}

function readList(
  lines: string[],
  start: number,
  first: ListMarker,
): { items: string[][]; next: number } {
  const baseIndent = first.indent;
  const ordered = first.ordered;
  const items: string[][] = [];
  let i = start;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      let next = i;
      while (next < lines.length && lines[next].trim() === "") next++;
      if (next >= lines.length) {
        i = next;
        break;
      }
      const nextMarker = getListMarker(lines[next]);
      if (!nextMarker || nextMarker.indent !== baseIndent || nextMarker.ordered !== ordered) {
        break;
      }
      i = next;
      continue;
    }

    const marker = getListMarker(line);
    if (!marker || marker.indent !== baseIndent || marker.ordered !== ordered) break;

    const itemLines: string[] = [marker.content];
    const contentIndent = marker.contentIndent;
    i++;

    while (i < lines.length) {
      const itemLine = lines[i];

      if (itemLine.trim() === "") {
        let next = i;
        while (next < lines.length && lines[next].trim() === "") next++;
        if (next >= lines.length) {
          i = next;
          break;
        }
        if (leadingWhitespaceLength(lines[next]) > baseIndent) {
          itemLines.push("");
          i++;
          continue;
        }
        break;
      }

      if (leadingWhitespaceLength(itemLine) > baseIndent) {
        itemLines.push(removeIndent(itemLine, contentIndent));
        i++;
        continue;
      }

      break;
    }

    while (itemLines.length > 1 && itemLines[itemLines.length - 1].trim() === "") {
      itemLines.pop();
    }
    items.push(itemLines);
  }

  return { items, next: i };
}

function isBlockStart(lines: string[], index: number): boolean {
  const line = lines[index];
  if (line === undefined) return false;
  if (line.trim() === "") return true;
  if (FENCE_OPEN_RE.test(line)) return true;
  if (HEADING_RE.test(line)) return true;
  if (THEMATIC_BREAK_RE.test(line)) return true;
  if (BLOCKQUOTE_RE.test(line)) return true;
  if (getListMarker(line)) return true;
  return isTableStart(lines, index);
}

function renderBlocks(lines: string[], options: { tightFirst?: boolean } = {}): string {
  const blocks: string[] = [];
  let firstBlock = true;
  let i = 0;

  const pushBlock = (html: string) => {
    blocks.push(html);
    firstBlock = false;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      i++;
      continue;
    }

    const fence = FENCE_OPEN_RE.exec(line);
    if (fence) {
      const codeBlock = readFencedCode(lines, i, fence);
      pushBlock(codeBlock.html);
      i = codeBlock.next;
      continue;
    }

    const heading = HEADING_RE.exec(line);
    if (heading) {
      const level = heading[1].length;
      pushBlock(`<h${level}>${renderInline(heading[2].trim())}</h${level}>`);
      i++;
      continue;
    }

    if (THEMATIC_BREAK_RE.test(line)) {
      pushBlock("<hr />");
      i++;
      continue;
    }

    const quoteMatch = BLOCKQUOTE_RE.exec(line);
    if (quoteMatch) {
      const quoteLines: string[] = [];
      let j = i;
      while (j < lines.length) {
        const inner = BLOCKQUOTE_RE.exec(lines[j]);
        if (!inner) break;
        quoteLines.push(inner[1]);
        j++;
      }
      let kind = "note";
      let body = quoteLines;
      const marker = quoteLines[0] ? CALLOUT_MARKER_RE.exec(quoteLines[0].trim()) : null;
      if (marker) {
        kind = marker[1].toLowerCase();
        body = quoteLines.slice(1);
      }
      const label = kind.charAt(0).toUpperCase() + kind.slice(1);
      const inner = body.join("\n").trim();
      pushBlock(`<blockquote class="changelog-callout changelog-callout-${kind}"><div class="changelog-callout-label">${label}</div>${inner ? renderBlocks(body) : ""}</blockquote>`);
      i = j;
      continue;
    }

    if (isTableStart(lines, i)) {
      const table = readTable(lines, i);
      pushBlock(table.html);
      i = table.next;
      continue;
    }

    const marker = getListMarker(line);
    if (marker) {
      const list = readList(lines, i, marker);
      const tag = marker.ordered ? "ol" : "ul";
      const items = list.items
        .map((itemLines) => `<li>${renderBlocks(itemLines, { tightFirst: true })}</li>`)
        .join("");
      pushBlock(`<${tag}>${items}</${tag}>`);
      i = list.next;
      continue;
    }

    const paragraphLines: string[] = [];
    while (i < lines.length) {
      const paragraphLine = lines[i];
      if (paragraphLine.trim() === "") break;
      if (paragraphLines.length > 0 && isBlockStart(lines, i)) break;
      paragraphLines.push(paragraphLine.trim());
      i++;
    }

    if (paragraphLines.length === 0) {
      // Defensive: never spin on an unrecognised line.
      i++;
      continue;
    }

    const inline = renderInline(paragraphLines.join(" "));
    if (options.tightFirst && firstBlock) {
      pushBlock(inline);
    } else {
      pushBlock(`<p>${inline}</p>`);
    }
  }

  return blocks.join("\n");
}

export function renderMarkdown(markdown: string): string {
  const normalized = (typeof markdown === "string" ? markdown : "").replace(/\r\n?/g, "\n");
  return renderBlocks(normalized.split("\n"));
}
