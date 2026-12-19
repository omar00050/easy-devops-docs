import type { Metadata } from "next";
import DocsPagination from "@/components/DocsPagination";
import DocPage from "@/components/DocPage";
import CodeBlock from "@/components/CodeBlock";
import VersionBadge from "@/components/VersionBadge";

export const metadata: Metadata = {
  title: "Background Service",
  description:
    "The Easy DevOps native service: what the daemon does, how to install, inspect and repair it on Linux and Windows, what status prints, which actions need an Administrator, the pinned Node runtime, and where its logs live.",
  keywords: ["Easy DevOps service", "systemd easy-devops", "Windows service DevOps", "background daemon", "operator helper", "pinned Node runtime"],
  alternates: { canonical: "/docs/service" },
  openGraph: {
    type: "article",
    url: "/docs/service",
    siteName: "Easy DevOps",
    title: "Background Service",
    description:
      "What the native service does, how to install, inspect and repair it, the pinned Node runtime, and where logs live.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Background Service",
    description:
      "What the native service does, how to install, inspect and repair it, the pinned Node runtime, and where logs live.",
  },
};

const C = "font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded";

const actions = [
  { action: "install", desc: "Write the service definition and enable it at boot (Linux / Windows Server) or at logon (Windows Personal). Prompts for the mode when Windows can go either way." },
  { action: "status", desc: "Show whether the service runs and whether it starts by itself. The dashboard shows the same state on the Processes page." },
  { action: "start", desc: "Start it now." },
  { action: "stop", desc: "Stop it until the next boot or logon. Use this before maintenance." },
  { action: "restart", desc: "Stop and start in one step." },
  { action: "logs", desc: "Print recent output and error lines from the service log." },
  { action: "repair", desc: "Reinstall the service definition without touching data or certificates — refreshes the runtime, re-applies folder and key permissions, refreshes an already-installed operator helper and normalises stored certificate paths." },
  { action: "uninstall", desc: "Remove the service definition. The data directory and every certificate stay where they are." },
];

export default function ServicePage() {
  return (
    <DocPage
      section="Operations"
      title="Background Service"
      description="The CLI is the control surface. A small native service is what keeps watching, notifying and staying connected while no terminal is open."
    >

      <h2 id="what-runs" className="text-xl font-bold mt-10 mb-4 text-foreground">
        What runs in the background{" "}
        <VersionBadge kind="added" version="1.4.0" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The service starts <code className={C}>ezz daemon</code> — one long-running process that
        owns the work that cannot wait for someone to open a terminal:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li><strong className="text-foreground">Monitors</strong> — domain health checks at a steady interval and certificate expiry tracking.</li>
        <li><strong className="text-foreground">Notifications</strong> — dispatch to your Discord and Telegram channels, including recovery messages when something comes back.</li>
        <li><strong className="text-foreground">Revision watcher</strong> — notices deployments and keeps their status current.</li>
        <li><strong className="text-foreground">Hub agent</strong> — the outbound connection to a paired Easy DevOps Hub, when one is configured.</li>
        <li><strong className="text-foreground">IPC channel</strong> — feeds live events to an open dashboard without either side opening a public port.</li>
        <li><strong className="text-foreground">Deploy hook</strong> — off until switched on; when enabled it listens for CI, even with the dashboard closed.</li>
      </ul>

      <div className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">note</div>
        <p className="text-muted leading-relaxed">
          The daemon serves <strong className="text-foreground">no HTTP port</strong> of its own; the
          one exception is the deploy hook, which is off until you switch it on and binds to loopback
          by default. The dashboard is started on demand with <code className={C}>ezz --dash</code> or{" "}
          <code className={C}>Open Dashboard</code>; the two processes talk over local IPC. This is
          why the service can run on a server with no exposed dashboard at all.
        </p>
      </div>

      <h2 id="service-commands" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Service commands{" "}
        <VersionBadge kind="added" version="1.4.0" />
      </h2>
      <CodeBlock lang="bash" filename="terminal">{`# Linux: sudo asks for your password in this terminal;
# nothing in Easy DevOps stores or sees it.
# Windows Personal: no elevation at all.
# Windows Server: one UAC consent for the service step.
ezz service install

# everyday inspection
ezz service status
ezz service logs

# lifecycle
ezz service stop
ezz service start
ezz service restart`}</CodeBlock>

      <p className="text-xs text-muted leading-relaxed mb-6">
        Administrator rights are needed for one thing only: <strong className="text-foreground">Windows
        Server mode</strong>, which registers a real Windows service and writes under{" "}
        <code className={C}>C:\ProgramData</code>. Windows Personal mode (a Startup-folder launcher)
        and everyday CLI use need none. On Linux, systemd unit installation uses{" "}
        <code className={C}>sudo</code> interactively, on your terminal — never through the dashboard.
        Which commands need it and which do not is set out in{" "}
        <a href="#administrator-rights" className="text-primary hover:underline">
          Administrator rights in Server mode
        </a>{" "}
        below.
      </p>

      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Action</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What it does</th>
          </tr>
        </thead>
        <tbody>
          {actions.map((item, index) => (
            <tr key={item.action} className={index % 2 === 1 ? "bg-primary/[0.015]" : ""}>
              <td className="py-2.5 px-4 font-mono text-xs font-semibold text-primary whitespace-nowrap">service {item.action}</td>
              <td className="py-2.5 px-4 text-xs text-muted leading-relaxed">{item.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 id="status-lines" className="text-base font-bold mt-8 mb-3 text-foreground">What service status shows</h3>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Besides whether the service is installed and running, <code className={C}>ezz service status</code>{" "}
        prints the lines that need action, each with its fix:
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li><strong className="text-foreground">Service account</strong> — <code className={C}>Service account: &lt;live account&gt;</code> (Windows Server): the account the service really runs as, with its SID. When it differs from the WinSW XML, the line adds <code className={C}>configured as &lt;xml account&gt;, running as &lt;live account&gt;</code> — information only, nothing is changed.{" "}<VersionBadge kind="added" version="1.4.13" /></li>
        <li><strong className="text-foreground">Operator folder access</strong> — <code className={C}>ok</code> or <code className={C}>failed - &lt;reason&gt;</code> on Windows Server.{" "}<VersionBadge kind="added" version="1.4.10" /></li>
        <li><strong className="text-foreground">Operator helper</strong> — <code className={C}>not installed (optional)</code>, <code className={C}>running, service connected (v…)</code>, <code className={C}>running, service not connected: &lt;reason&gt;</code>, <code className={C}>stopped</code> or <code className={C}>failed</code> with the reason and fix; a version mismatch or a stale <code className={C}>pipe-host.ps1</code> stamp names <code className={C}>ezz service repair</code>.{" "}<VersionBadge kind="added" version="1.4.11" />{" "}<VersionBadge kind="changed" version="1.4.13" />{" "}<VersionBadge kind="changed" version="1.4.14" />{" "}<VersionBadge kind="changed" version="1.4.15" /></li>
        <li><strong className={C}>Nginx owner</strong> — the account running nginx, or <code className={C}>not running</code>, plus one <code className={C}>Nginx startup entry:</code> line per Startup shortcut/script, task or service that mentions nginx.{" "}<VersionBadge kind="added" version="1.4.11" /></li>
        <li><strong className={C}>Saved changes not applied yet</strong> — nginx has not reloaded a tested config change; the line gives the reason and <code className={C}>ezz nginx reload</code>.{" "}<VersionBadge kind="added" version="1.4.11" /></li>
        <li><strong className={C}>Certificate renewals: N failing</strong> — the failing domain and its reason, shown even without a notification channel.{" "}<VersionBadge kind="added" version="1.4.10" /></li>
      </ul>

      <h3 id="platforms" className="text-base font-bold mt-8 mb-3 text-foreground">How each platform runs it</h3>
      <table className="w-full text-sm border-collapse mb-10">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Platform</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Mechanism</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Starts</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium">Linux</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">systemd unit <code className={C}>easy-devops.service</code></td>
            <td className="py-3 px-4 text-muted text-xs">at boot</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium">Windows Server</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">WinSW service <code className={C}>EasyDevOps</code>, running as <code className={C}>NT SERVICE\EasyDevOps</code></td>
            <td className="py-3 px-4 text-muted text-xs">at boot</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium">Windows Personal</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Startup-folder supervisor — no admin rights, no Windows service</td>
            <td className="py-3 px-4 text-muted text-xs">at logon</td>
          </tr>
        </tbody>
      </table>

      <p className="text-sm text-muted leading-relaxed mb-10">
        The native service is not a PM2 app. On Linux and Windows Personal the daemon runs{" "}
        <code className={C}>pm2 resurrect</code> once on its first start after a server reboot when
        PM2 is installed, not running, and a saved list exists — so your PM2 apps come back after a
        reboot. Later restarts never restore, so apps you stopped stay stopped. It can be turned off
        in Settings → General or with <code className={C}>ezz processes boot-restore off</code>. On
        Windows Server it runs as <code className={C}>NT SERVICE\EasyDevOps</code>, a different
        account from the one that owns PM2, so without the optional operator helper it reports that
        PM2 rather than using it. With the helper installed, the helper runs <code className={C}>pm2 resurrect</code>{" "}
        and <code className={C}>pm2 save</code> once on its first start after an OS boot when the
        boot-restore setting is on. See{" "}
        <a href="/docs/pm2-windows-server" className="text-primary hover:underline">
          PM2 on Windows Server
        </a>{" "}
        for what the Hub shows and allows or refuses, what still manages the apps, and the reboot
        behaviour on every platform.{" "}
        <VersionBadge kind="added" version="1.4.10" />{" "}
        <VersionBadge kind="changed" version="1.4.11" />
      </p>

      <h2 id="administrator-rights" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Which actions need an elevated Administrator{" "}
        <VersionBadge kind="added" version="1.4.10" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The answer is different on each platform. The rule is simple: changing the service itself or
        the files it runs needs the platform&apos;s administrator rights; everyday work does not.
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Action</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Linux</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Windows Server</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Windows Personal</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium align-top">Install, repair or recover the service</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Root (<code className={C}>sudo</code>) — sudo asks in your terminal.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell — one UAC consent, no password.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No elevation. A Startup-folder launcher runs as you.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium align-top">Uninstall the service, <code className={C}>uninstall --purge</code></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Root (<code className={C}>sudo</code>).</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No elevation.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>ezz update</code>, Settings → Update, <code className={C}>ezz runtime update</code></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Root (<code className={C}>sudo</code>).</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell. The dashboard does not start an update from a non-elevated session; it shows the command.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No elevation; the dashboard update runs as you.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>service start|stop|restart</code></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Uses the one-time five-command sudoers rule from Settings → Linux Permissions; without it, sudo.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No — the installing account is granted start, stop and query on the service.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No elevation.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>service status</code>, <code className={C}>service logs</code>, everyday CLI and dashboard</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No elevation.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No — your account has Modify on the data directory from install or repair.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No elevation.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium align-top">Writing nginx configs and certificates</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">The account that owns the folders, or <code className={C}>sudo</code>; the one-time setup in Settings → Linux Permissions hands the folders over.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No, once folder access is applied: install, repair and update grant your account access to the nginx and SSL folders and make new keys readable by your account.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No elevation; the folders belong to you.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium align-top">
              <code className={C}>ezz operator install|uninstall|start|stop|restart</code> (optional operator helper){" "}
              <VersionBadge kind="added" version="1.4.11" />
            </td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Not available — Windows Server only.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell. The helper is opt-in and never installed by service install, repair, recover or update. <code className={C}>ezz operator status</code> and <code className={C}>ezz operator logs</code> need no elevation.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Not available.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium align-top">
              <code className={C}>ezz nginx owner-fix</code>, <code className={C}>ezz nginx startup-cleanup</code>{" "}
              <VersionBadge kind="added" version="1.4.11" />
            </td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Not applicable — service ownership is Windows Server only.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell when stopping the foreign nginx or moving Startup entries needs it. Both ask for confirmation (or <code className={C}>--confirm</code>; <code className={C}>--yes</code> never confirms them).</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Not applicable.</td>
          </tr>
        </tbody>
      </table>

      <h3 id="relaunch-prompt" className="text-base font-bold mt-8 mb-3 text-foreground">
        The &quot;Relaunch as administrator?&quot; prompt
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-4">
        On Windows Server, run an elevated command from a normal PowerShell and it asks first:{" "}
        <code className={C}>This needs administrator rights. Relaunch as administrator? (Y/n)</code>.
        <strong className="text-foreground"> Y</strong> (the default) opens a new elevated PowerShell
        window through a single UAC prompt — no password — which runs the same command with the same
        arguments, shows its own output and stays open at the end. The original window says it handed
        off and changes nothing. <strong className="text-foreground">N</strong> prints the exact
        command and changes nothing.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The same prompt also appears when an nginx, SSL or domain command — or{" "}
        <code className={C}>ezz --dash</code> — finds that your Windows account cannot write the
        nginx or SSL folder. In that case Easy DevOps offers the relaunch; if the folder is still
        denied in the elevated copy, it prints the exact fix instead of pretending.{" "}
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`ezz service install
This needs administrator rights. Relaunch as administrator? (Y/n)

# Y   -> one UAC prompt, then the same command in an elevated window
# N   -> the command is printed, nothing changes
# no terminal (script, CI) -> the command is printed, exit code 3

# Folder access denied (nginx, SSL, domains, --dash):
# Y   -> one UAC prompt, the same command runs elevated
# N   -> the fix is printed, exit code 1`}</CodeBlock>

      <h3 id="script-fix" className="text-base font-bold mt-8 mb-3 text-foreground">
        What to do in a script or CI
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-4">
        There is no terminal to answer in, so nothing is relaunched and nothing hangs waiting for a
        UAC prompt. Easy DevOps prints the exact command to run:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-4">
        <li>
          <strong className="text-foreground">Service, update and runtime commands:</strong> the
          command is printed and the exit code is <code className={C}>3</code>. Run that command from
          an Administrator PowerShell (Windows) or with <code className={C}>sudo</code> (Linux).
        </li>
        <li>
          <strong className="text-foreground">nginx, SSL and domain writes (Windows Server):</strong>{" "}
          the fix is printed and the exit code is <code className={C}>1</code>. Run the same command
          from an Administrator PowerShell, or once{" "}
          <code className={C}>ezz service repair</code> from an Administrator PowerShell, which gives
          your account access. <code className={C}>--yes</code> does not turn this check off and does
          not relaunch.
        </li>
        <li>
          <strong className="text-foreground">Linux:</strong> the printed fix is the{" "}
          <code className={C}>sudo</code> command, or the{" "}
          <code className={C}>Settings → Linux Permissions</code> hint. Easy DevOps never prompts for
          a password.
        </li>
      </ul>
      <CodeBlock lang="powershell" filename="Administrator PowerShell - the printed fix">{`ezz --dash
# Run the same command from an Administrator PowerShell (ezz --dash), or once:
# ezz service repair from an Administrator PowerShell, which gives your account access.`}</CodeBlock>

      <h3 id="dashboard-elevation" className="text-base font-bold mt-8 mb-3 text-foreground">
        What the dashboard shows when it needs elevation{" "}
        <VersionBadge kind="added" version="1.4.10" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The dashboard never elevates and never asks for a password: it cannot raise UAC or a sudo
        prompt. When an nginx or SSL action fails because the folder is denied, the API answers{" "}
        <code className={C}>403 elevation_required</code> and the page shows the reason and the
        exact command and shell — Windows: <code className={C}>ezz --dash</code> in an{" "}
        <strong className="text-foreground">Administrator PowerShell</strong>; Linux:{" "}
        <code className={C}>sudo ezz --dash</code> in <strong className="text-foreground">a
        terminal with sudo</strong>. Service start, stop and restart answer the same way when they
        need an Administrator terminal (for example{" "}
        <code className={C}>ezz service stop</code> in an{" "}
        <code className={C}>Administrator PowerShell</code>). It never fails silently.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The response carries <code className={C}>command</code>, <code className={C}>shell</code>{" "}
        and <code className={C}>fix</code>; the fix on Windows says:{" "}
        <code className={C}>
          Run the same command from an Administrator PowerShell (ezz --dash), or once: ezz service
          repair from an Administrator PowerShell, which gives your account access.
        </code>{" "}
        On Linux it names sudo or <code className={C}>Settings → Linux Permissions</code>.
      </p>

      <p className="text-sm text-muted leading-relaxed mb-4">
        Both service rights go to the account that ran install or repair, matched by SID rather than
        by name: start, stop and query on the service, and Modify on the data directory. The same
        account also gets Modify on the live nginx and SSL folders, and read access to certificate
        private keys. Nothing else is granted — that account still cannot change the service&apos;s
        configuration or delete it, and the rights are never given to{" "}
        <code className={C}>Users</code> or <code className={C}>Everyone</code>.{" "}
        <code className={C}>ezz service status</code> shows the start and stop right on its{" "}
        <code className={C}>Without admin</code> line and{" "}
        <code className={C}>Operator folder access: ok</code> (or the failure and the repair command)
        on Windows Server. An older install gets the service, data and folder rights by running{" "}
        <code className={C}>ezz service repair</code> once as administrator. Repair also refreshes
        an already-installed operator helper (it never installs one), normalises stored certificate
        paths to forward slashes and rewrites the service definition.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The runtime directory (<code className={C}>C:\ProgramData\easy-devops\runtime</code>) and the
        wrapper (<code className={C}>...\bin</code>) stay administrator-only on purpose: replacing{" "}
        <code className={C}>node.exe</code> there would run code as the service account. They no
        longer inherit the data directory&apos;s permissions, so the access above does not reach them.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        On <code className={C}>ezz service uninstall</code> the start and stop right goes with the
        service, and the data-directory access is removed when the data is moved back. If you keep the
        data in <code className={C}>C:\ProgramData</code> your account keeps access, so the CLI still
        works; <code className={C}>--purge</code> removes the folder.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Dashboard <strong className="text-foreground">Settings &gt; Update</strong> in Server mode does
        not start an update from a non-elevated dashboard. It shows that updating needs{" "}
        <code className={C}>ezz update</code> from an Administrator PowerShell, with a copy button.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        On Windows, an update runs in a detached worker. After the pre-update checks and service
        stop, the caller writes a handoff record to{" "}
        <code className={C}>&lt;dataDir&gt;/update-status.json</code> and starts the worker, then
        exits so the package folder is free. The worker waits for that caller to exit, runs the npm
        install in a neutral working directory, completes the post-update step, starts and verifies
        the service, writes every phase to <code className={C}>update-status.json</code> and{" "}
        <code className={C}>&lt;dataDir&gt;/logs/update.log</code>, and rolls back on failure. The
        next <code className={C}>ezz</code> start prints a one-time summary of the finished CLI
        update (from → to, result, reason, log path). If the worker cannot start, the update falls
        back to the in-process path. A blocked npm step lists the processes holding the package
        folder and leaves the old version intact — see{" "}
        <a href="/docs/troubleshooting#updating-windows-ebusy" className="text-primary hover:underline">
          Updating on Windows fails with EBUSY
        </a>
        .
      </p>

      <h2 id="runtime" className="text-xl font-bold mt-10 mb-4 text-foreground">
        The pinned Node runtime{" "}
        <VersionBadge kind="added" version="1.4.0" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        A service records an absolute path to one Node binary. If that path lives inside nvm and you
        later switch versions, the service would be pointing at a runtime that no longer exists.
        Easy DevOps pins a runtime per installation instead — a managed link at{" "}
        <code className={C}>&lt;data directory&gt;/runtime/node</code> on Linux, and a copied{" "}
        <code className={C}>node.exe</code> for a Windows Server service.
      </p>
      <CodeBlock lang="bash" filename="terminal">{`ezz runtime status   # the pinned version and available LTS releases
ezz runtime update   # move the service to a newer Node, with rollback`}</CodeBlock>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-10">
        <li><code className={C}>runtime update</code> keeps the previous runtime long enough to roll back if the service fails to start on the new one.</li>
        <li>Updating Node with nvm does not move the service; the pin is deliberate. Use <code className={C}>runtime update</code>.</li>
        <li>Native modules are rebuilt for the pinned ABI — pairing a different Node with an existing <code className={C}>.node</code> file is what breaks services after a version switch.</li>
      </ul>

      <h2 id="logs" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Logs and diagnostics
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <code className={C}>ezz service logs</code> prints the most recent output and error lines.
        On Linux, <code className={C}>journalctl -u easy-devops</code> carries the same stream. For a
        live look while debugging, run the worker in your terminal instead:
      </p>
      <CodeBlock lang="bash" filename="terminal">{`ezz daemon
# foreground, no web port. Ctrl+C to stop.
# Refuses to start a second copy — the single-instance lock is held
# by the installed service while it runs.`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-4">
        On Windows Server, the optional operator helper has its own log:{" "}
        <code className={C}>&lt;dataDir&gt;/logs/operator-helper.log</code>, printed by{" "}
        <code className={C}>ezz operator logs</code> (last 50 lines, or{" "}
        <code className={C}>--lines N</code>). Updates write{" "}
        <code className={C}>&lt;dataDir&gt;/logs/update.log</code> and the result record in{" "}
        <code className={C}>&lt;dataDir&gt;/update-status.json</code>. Pending nginx changes live
        in <code className={C}>&lt;dataDir&gt;/nginx-pending-apply.json</code>.{" "}
        <VersionBadge kind="added" version="1.4.11" />
      </p>

      <div className="rounded-xl border border-border bg-surface p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">repair</div>
        <p className="text-muted leading-relaxed">
          If an update is interrupted, the CLI stays usable even when the service definition is
          broken. <code className={C}>ezz service repair</code> rewrites the unit or service entry,
          re-pins the runtime and leaves your data untouched. Since 1.4.14 it resolves Windows
          PowerShell 5.1 at its real path, and when the operator helper process list cannot be read
          it ends the helper task and stops the recorded helper PIDs (failing only if{" "}
          <code className={C}>runtime\node.exe</code> is still locked) so repair continues and the
          helper comes back afterwards. Since 1.4.15 repair copies the current{" "}
          <code className={C}>pipe-host.ps1</code> and refreshes the helper before starting it again, so
          the helper is stopped once and started once and verified running at the end.{" "}
          <VersionBadge kind="changed" version="1.4.14" />{" "}
          <VersionBadge kind="changed" version="1.4.15" />
        </p>
      </div>

      <div className="mt-3 rounded-xl border border-border bg-surface p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">troubleshooting</div>
        <p className="text-muted leading-relaxed">
          A stop that was not clean, a crash loop, or an install that failed at the service step —
          see <a href="/docs/troubleshooting" className="text-primary hover:underline">Troubleshooting</a> for
          the log to read in each mode and the known fixes.
        </p>
      </div>

      <DocsPagination
        prev={{ title: "Deployments", href: "/docs/deployments", section: "Using the CLI" }}
        next={{ title: "PM2 on Windows Server", href: "/docs/pm2-windows-server", section: "Operations" }}
      />
    </DocPage>
  );
}
