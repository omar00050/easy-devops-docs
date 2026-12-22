import type { Metadata } from "next";
import type { ReactNode } from "react";
import DocsPagination from "@/components/DocsPagination";
import VersionBadge from "@/components/VersionBadge";
import DocPage from "@/components/DocPage";
import CliTerminal from "@/components/CliTerminal";
import {
  Boxes,
  Globe,
  Settings,
  ShieldCheck,
  RefreshCw,
  Link2,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

export const metadata: Metadata = {
  title: "CLI Interface",
  description:
    "The Easy DevOps interactive CLI: the real main menu, its sub-menus, clean pages with a breadcrumb, and every scripted command (domains, ssl, nginx, operator, deploy, processes, notifications, service, hub, runtime, update, cleanup, uninstall, dashboard) and global flag, with the applied and pending output rules.",
  keywords: ["Easy DevOps CLI", "ezz command", "interactive DevOps menu", "terminal UI", "CLI flags", "CLI pairing", "ezz domains", "ezz ssl", "ezz nginx", "ezz operator", "ezz deploy", "ezz processes", "ezz service", "--json", "--allow-stop", "--disable-distro-default", "--confirm", "nginx owner-fix", "nginx secure-dir", "ezz nginx secure-dir", "ssl unmanaged", "domains rewrite"],
  alternates: { canonical: "/docs/cli" },
  openGraph: {
    type: "article",
    url: "/docs/cli",
    siteName: "Easy DevOps",
    title: "CLI Interface",
    description:
      "The interactive terminal interface: the menu map, sub-menus, and every non-interactive command and flag.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CLI Interface",
    description:
      "The interactive terminal interface: the menu map, sub-menus, and every non-interactive command and flag.",
  },
};

const C = "font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded";

const menuMap = [
  { icon: Boxes, title: "Node.js Manager", desc: "Switch Node versions, manage global packages, update npm." },
  { icon: Globe, title: "Nginx Manager", desc: "Start, stop, reload or restart nginx, test the config, view the error log, install nginx." },
  { icon: ShieldCheck, title: "SSL Manager", desc: "Create a certificate, renew one, renew everything expiring within 30 days." },
  { icon: Link2, title: "Domain Manager", desc: "List, add, edit, enable/disable and delete reverse-proxy domains." },
  { icon: Link2, title: "Hub", desc: "Connect this server to an Easy DevOps Hub, check the agent state, or unlink it." },
  { icon: LayoutDashboard, title: "Open Dashboard", desc: "Start the web dashboard, open it in a browser, or stop it." },
  { icon: Settings, title: "Settings", desc: "Port, auth and listen address, directories, ACME email, auto-renew, deployments folder, Linux permissions." },
  { icon: RefreshCw, title: "Check for Updates", desc: "Ask npm for a newer Easy DevOps release and install it." },
  { icon: LogOut, title: "Exit", desc: "Leave cleanly. Ctrl+C works at any prompt." },
];

const flags: {
  flag: string;
  desc: string;
  badges?: ReactNode;
}[] = [
  { flag: "<none>", desc: "Start the interactive menu." },
  { flag: "system-info", desc: "Print detected system info and exit." },
  { flag: "daemon", desc: "Run the background worker in the foreground: monitoring, notifications and the Hub agent. No web port is opened." },
  { flag: "service <action>", desc: "Native background service: install, uninstall, status, start, stop, restart, logs, repair." },
  { flag: "operator <action>", desc: "Windows Server operator helper (optional): status, install, start, stop, restart, logs, uninstall. Status and logs need no elevation; install/start/stop/restart/uninstall need an Administrator PowerShell.", badges: <VersionBadge kind="added" version="1.4.11" /> },
  { flag: "runtime <action>", desc: "The Node runtime the service is pinned to: status, update." },
  { flag: "update", desc: "Update Easy DevOps itself, then restart the service." },
  { flag: "cleanup", desc: "List reclaimable files and remove the ones you choose. Add --days N for the log age." },
  { flag: "uninstall", desc: "Remove Easy DevOps. Needs --purge to do anything." },
  { flag: "dashboard <action>", desc: "Currently setup-code: issue a new first-run setup code." },
  { flag: "hub <action>", desc: "connect <link>, status or unlink [--yes]. Pair this server with a Hub from the terminal, or inspect and remove the pairing." },
  { flag: "--dash", desc: "Run the dashboard in this terminal and print its URL.", badges: <VersionBadge kind="added" version="1.4.0" /> },
  { flag: "--dev", desc: "Use an isolated .dev-data directory; combine with --dash.", badges: <VersionBadge kind="added" version="1.4.0" /> },
  { flag: "--classic-ui", desc: "Serve the legacy EJS dashboard for one run.", badges: <VersionBadge kind="added" version="1.4.0" /> },
  { flag: "--purge", desc: "With uninstall: remove the service, the pinned runtime and the data directory, after exporting a backup.", badges: <VersionBadge kind="added" version="1.4.0" /> },
  { flag: "--days N", desc: "With cleanup: treat logs older than N days as reclaimable (default 14).", badges: <VersionBadge kind="added" version="1.4.0" /> },
  { flag: "--yes", desc: "Answer the confirmations yes. For scripts. Never confirms stopping nginx, disabling a distribution default site, or the nginx owner-fix, startup-cleanup, secure-dir, conflicts resolve and ssl take-over actions.", badges: <VersionBadge kind="changed" version="1.4.12" /> },
  { flag: "--confirm", desc: "Confirm a destructive or service-affecting action instead of being asked: nginx owner-fix, nginx startup-cleanup, nginx secure-dir, nginx conflicts resolve and ssl take-over. Never implied by --yes.", badges: <VersionBadge kind="added" version="1.4.11" /> },
  { flag: "--json", desc: "Print one JSON document and nothing else; exit 0 or 1. Scripts use this instead of reading text.", badges: <VersionBadge kind="added" version="1.4.10" /> },
  { flag: "--allow-stop", desc: "With ssl issue|renew: allow a brief nginx stop for the standalone ACME challenge. Never implied by --yes.", badges: <VersionBadge kind="added" version="1.4.10" /> },
  { flag: "--all", desc: "With ssl renew: renew every certificate expiring within 30 days.", badges: <VersionBadge kind="added" version="1.4.10" /> },
  { flag: "--overwrite", desc: "With domains edit: replace a hand-edited nginx config (the manual version is kept as a backup first).", badges: <VersionBadge kind="added" version="1.4.10" /> },
  { flag: "--disable-distro-default", desc: "With nginx reject-unknown on: back up and disable the distribution default site. Never implied by --yes.", badges: <VersionBadge kind="added" version="1.4.10" /> },
  { flag: "--in-use <choice>", desc: "With ssl delete on a certificate in use: renew | replace | remove-https | refuse.", badges: <VersionBadge kind="added" version="1.4.10" /> },
  { flag: "--replacement <certificate>", desc: "With ssl delete --in-use=replace: the certificate that replaces the one being deleted.", badges: <VersionBadge kind="added" version="1.4.10" /> },
  { flag: "--lines N", desc: "With deploy logs or processes logs: number of lines (default 200).", badges: <VersionBadge kind="added" version="1.4.10" /> },
  { flag: "--adopt-existing-data / --set-aside-existing-data", desc: "With service install when C:\\ProgramData\\easy-devops holds an earlier Server-mode install's data: keep it, or move it aside to easy-devops.old-<date>. Without either, install asks and changes nothing when it cannot ask. Never both.", badges: <VersionBadge kind="added" version="1.4.8" /> },
  { flag: "-h, --help", desc: "Show every command, flag and example." },
  { flag: "-v, --version", desc: "Print the installed version." },
];

const subMenus = [
  { name: "Nginx Manager", items: "Reload nginx · Restart nginx · Stop nginx · Start nginx · Test config · View error log · Install nginx (when nginx is not installed)" },
  { name: "SSL Manager", items: "Create new certificate (HTTP-01 or DNS-01) · Renew a certificate · Renew all expiring within 30 days" },
  { name: "Domain Manager", items: "List Domains · Add Domain · Edit Domain · Enable / Disable Domain · Delete Domain" },
  { name: "Node.js Manager", items: "Switch Node version · Manage global packages · Update npm" },
  { name: "Open Dashboard", items: "Start dashboard · Stop dashboard · Open in browser · How to use (the first two depend on whether it is already running)" },
  { name: "Hub", items: "Connect / re-pair · Status · Unlink (the same as ezz hub connect | status | unlink)" },
  { name: "Settings", items: "Dashboard Port · Dashboard Auth · Listen On · Nginx Directory · SSL Directory · ACME Email · SSL Auto-Renew · Deployments Folder · Setup Linux Permissions" },
];

export default function CliPage() {
  return (
    <DocPage
      section="Using the CLI"
      title="CLI Interface"
      description="One binary, two names: easy-devops and ezz. Everything the tool does is reachable from a keyboard-driven menu that shows the state of your server before you touch it."
    >
      <CliTerminal className="mt-2" />
      <p className="mt-3 text-center font-mono text-[11px] text-muted">
        Visual preview — try the three scenarios above.
      </p>

      <h2 id="interactive-menu" className="text-xl font-bold mt-10 mb-4 text-foreground">
        The interactive menu
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Run <code className={C}>ezz</code> with no arguments. The banner prints the version and the
        data directory in use, followed by a detected-status line, so a broken server is visible before
        you choose anything.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-8">
        <li><strong className="text-foreground">Arrow keys</strong> move, <strong className="text-foreground">Enter</strong> selects, <strong className="text-foreground">Ctrl+C</strong> leaves at any prompt.</li>
        <li>Every manager is a sub-menu. You come back to the main menu when a task finishes — nothing is one-shot.</li>
        <li>Prompts validate as you type: domain names, ports and paths are checked before a config is written.</li>
        <li>The CLI and the dashboard read the same SQLite database, so a domain added in either place appears in both.</li>
        <li>Node.js versions are fetched live from nvm (<code className={C}>nvm ls-remote --lts</code> on Linux, <code className={C}>nvm list available</code> on Windows) — the menu never ships a hard-coded list.</li>
      </ul>

      <h2 id="pages" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Clean pages, and nothing to scroll back through{" "}<VersionBadge kind="added" version="1.4.0" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Each screen is drawn from a clean page with a breadcrumb — <code className={C}>Easy DevOps &gt; SSL &gt; Issue</code> —
        instead of stacking every menu you passed on the way. The screen is cleared only where clearing helps:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-8">
        <li><strong className="text-foreground">A real terminal</strong> gets the clear sequence. It also removes the previous page from the scrollback, so an old menu cannot be scrolled back into view by mistake.</li>
        <li><strong className="text-foreground">A pipe, a file or CI never gets an escape byte.</strong> <code className={C}>ezz hub status | tee log</code> and a CI log stay plain text with every line intact; the same is true of a captured test run.</li>
        <li><strong className="text-foreground">Long operations hold their result until Enter</strong>, so it does not vanish behind the next repaint. When nobody can press Enter — a pipe or CI — the prompt is skipped rather than hanging the script.</li>
        <li><strong className="text-foreground">One label for leaving.</strong> Every sub-menu shows <code className={C}>← Back</code>; the main menu shows <code className={C}>✖ Exit</code>. Ctrl+C still leaves from any prompt.</li>
      </ul>

      <h2 id="menu-map" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Menu map
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-8">
        {menuMap.map((item) => (
          <div
            key={item.title}
            className="group flex items-start gap-3 rounded-xl border border-border bg-surface/50 p-4 transition-colors hover:border-primary/30"
          >
            <span className="mt-0.5 rounded-lg border border-border bg-background/60 p-2 text-primary">
              <item.icon className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">{item.title}</span>
              <span className="mt-0.5 block text-xs leading-relaxed text-muted">{item.desc}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="text-sm text-muted leading-relaxed mb-8">
        The background service is not a menu item. It is managed with{" "}
        <code className={C}>ezz service …</code> from a terminal, and its state is shown on the
        Processes page in the dashboard.
      </p>

      <h2 id="submenus" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Sub-menus
      </h2>
      <div className="space-y-2 mb-10">
        {subMenus.map((menu) => (
          <div key={menu.name} className="rounded-xl border border-border bg-surface/50 p-4">
            <div className="text-sm font-semibold text-foreground">{menu.name}</div>
            <div className="mt-1 text-xs leading-relaxed text-muted">{menu.items}</div>
          </div>
        ))}
      </div>

      <h2 id="automation" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Scripted commands{" "}<VersionBadge kind="added" version="1.4.10" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Every command below is non-interactive and safe in a script. Add <code className={C}>--json</code>{" "}
        to get one JSON document and nothing else; the exit code is 0 or 1. Run
        <code className={C}> ezz --help</code> for the complete list.
      </p>
      <table className="w-full text-sm border-collapse mb-8">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Command</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What it does</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">domains list</td>
            <td className="py-2.5 px-4 text-xs text-muted">List domains, their ports and SSL state.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz domains list --json</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">domains add</td>
            <td className="py-2.5 px-4 text-xs text-muted">Interactive: add a domain and write its nginx config.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz domains add</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">domains edit &lt;name&gt;</td>
            <td className="py-2.5 px-4 text-xs text-muted">Interactive: change a domain. A hand-edited file needs <code className={C}>--overwrite</code>.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz domains edit example.com --overwrite</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">domains rewrite &lt;name&gt;{" "}<VersionBadge kind="added" version="1.4.11" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Rewrite the nginx file from stored settings when it does not match. Backup, write, <code className={C}>nginx -t</code>, reload; a failed test restores, a failed reload stays pending. A hand-edited file needs <code className={C}>--overwrite</code>.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz domains rewrite example.com</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">domains enable | disable &lt;name&gt;</td>
            <td className="py-2.5 px-4 text-xs text-muted">Turn a domain on or off without deleting it.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz domains enable example.com<br />ezz domains disable example.com</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">domains delete &lt;name&gt;</td>
            <td className="py-2.5 px-4 text-xs text-muted">Delete a domain and its nginx config. <code className={C}>--yes</code> skips the question.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz domains delete example.com --yes</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">ssl list{" "}<VersionBadge kind="changed" version="1.4.11" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Certificates, expiry, served certificate and its reason (<code className={C}>no-https-server-block</code>, <code className={C}>other-file-serves</code>, <code className={C}>fingerprint-differs</code>), failing renewals and unmanaged certificates.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz ssl list</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">ssl unmanaged{" "}<VersionBadge kind="added" version="1.4.11" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">List certificates used by active nginx files from outside <code className={C}>sslDir</code> (for example <code className={C}>C:/certbot/live/...</code>), with expiry and warnings.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz ssl unmanaged</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">ssl take-over &lt;file|domain&gt;{" "}<VersionBadge kind="added" version="1.4.11" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Take over an unmanaged certificate: issue a managed certificate for the name, point the nginx file at it, test and reload. Needs <code className={C}>--confirm</code> (or answer the prompt); <code className={C}>--domain &lt;name&gt;</code> names the domain when taking over by file.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz ssl take-over C:/certbot/live/example.com/fullchain.pem --domain example.com --confirm</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">ssl issue &lt;domain&gt;</td>
            <td className="py-2.5 px-4 text-xs text-muted">Issue a certificate. Shows the challenge-location diff and asks; <code className={C}>--allow-stop</code> allows the brief nginx stop.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz ssl issue example.com --yes --allow-stop</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">ssl renew &lt;domain&gt; | renew --all</td>
            <td className="py-2.5 px-4 text-xs text-muted">Renew one certificate, or all expiring within 30 days.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz ssl renew example.com<br />ezz ssl renew --all</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">ssl delete &lt;domain&gt;</td>
            <td className="py-2.5 px-4 text-xs text-muted">Delete a certificate; refuses or detaches when it is in use (see below).</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz ssl delete old.example.com --in-use=remove-https</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">nginx status | start | stop | restart | reload | test{" "}<VersionBadge kind="changed" version="1.4.11" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Control and test nginx. <code className={C}>stop</code> asks first unless <code className={C}>--yes</code>. <code className={C}>status</code> also prints the owner and any Startup entries. On Windows Server with service-managed nginx these actions go through the service; a successful control says <code className={C}>Applied — nginx reloaded</code> and shows warnings separately.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz nginx status<br />ezz nginx start<br />ezz nginx stop --yes<br />ezz nginx restart<br />ezz nginx reload<br />ezz nginx test</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">nginx reject-unknown on | off</td>
            <td className="py-2.5 px-4 text-xs text-muted">Turn the unknown-domain catch-all on or off. <code className={C}>on</code> with a distribution default site needs <code className={C}>--disable-distro-default</code>.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz nginx reject-unknown on --disable-distro-default<br />ezz nginx reject-unknown off</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">nginx config backups &lt;file&gt;</td>
            <td className="py-2.5 px-4 text-xs text-muted">List the stored backups for one nginx config file, newest first.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz nginx config backups example.com.conf</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">nginx config restore &lt;file&gt; &lt;id&gt;</td>
            <td className="py-2.5 px-4 text-xs text-muted">Back up the current file, restore a stored backup, test and reload; a failed test restores, a failed reload stays pending.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz nginx config restore example.com.conf 2026-12-15T...-a1b2c3</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">nginx owner-fix | startup-cleanup{" "}<VersionBadge kind="added" version="1.4.11" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Windows Server only. <code className={C}>owner-fix</code> stops nginx briefly, moves it under the Easy DevOps service and restores the previous state on failure. <code className={C}>startup-cleanup</code> moves Startup shortcuts/scripts to <code className={C}>&lt;dataDir&gt;/nginx-backups/startup/&lt;date&gt;/</code> and disables matching tasks/services after exporting their config; never deletes. Both need <code className={C}>--confirm</code> or a prompt (<code className={C}>--yes</code> never confirms them).</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz nginx owner-fix --confirm<br />ezz nginx startup-cleanup --confirm</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">nginx secure-dir [--confirm]{" "}<VersionBadge kind="added" version="1.4.19" />{" "}<VersionBadge kind="changed" version="1.4.20" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Windows. Without <code className={C}>--confirm</code> it is a read-only check of the nginx and SSL folders that exits 1 when something is open or needs a review. <code className={C}>--confirm</code> removes inherited write access for Users and Authenticated Users and gives them read and execute back; it saves the current permissions to <code className={C}>&lt;dataDir&gt;/acl-backups/</code> first, restores them on failure, and reports explicit grants or foreign owners without changing them. Needs an Administrator PowerShell (it offers to relaunch elevated; it works in Windows Personal mode too). <code className={C}>--yes</code> never confirms it; <code className={C}>--json</code> prints one JSON document. Linux prints Not needed here.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz nginx secure-dir<br />ezz nginx secure-dir --confirm<br />ezz nginx secure-dir --json</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">nginx conflicts [resolve &lt;name&gt; &lt;file&gt;]{" "}<VersionBadge kind="added" version="1.4.11" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">List duplicate <code className={C}>server_name</code> definitions (managed, hand-edited, legacy) and which file wins. <code className={C}>resolve</code> moves a non-winning legacy duplicate to <code className={C}>&lt;nginxDir&gt;/conf/easy-devops-backup/&lt;date&gt;/</code> (never deleted), then tests and reloads; needs <code className={C}>--confirm</code>.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz nginx conflicts<br />ezz nginx conflicts resolve example.com C:/nginx/conf.d/old-certbot.conf --confirm</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">deploy list | create | run | rollback | logs | status</td>
            <td className="py-2.5 px-4 text-xs text-muted">Manage deployments: <code className={C}>create</code> is interactive; <code className={C}>logs</code> takes <code className={C}>--lines N</code>; secrets are never printed.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz deploy list<br />ezz deploy create<br />ezz deploy run my-app<br />ezz deploy rollback my-app<br />ezz deploy logs my-app --lines 100<br />ezz deploy status my-app</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">processes list | start | stop | restart | logs | boot-restore</td>
            <td className="py-2.5 px-4 text-xs text-muted">Control PM2 processes as the current user. <code className={C}>stop</code> and <code className={C}>restart</code> ask unless <code className={C}>--yes</code>; <code className={C}>logs</code> takes <code className={C}>--lines N</code>. <code className={C}>boot-restore on|off|status</code> turns restoring the saved PM2 apps on the daemon&apos;s first start after a reboot on or off, or shows the current setting.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz processes list<br />ezz processes start my-app<br />ezz processes stop my-app --yes<br />ezz processes restart my-app<br />ezz processes logs my-app --lines 100<br />ezz processes boot-restore status<br />ezz processes boot-restore off<br />ezz processes boot-restore on</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">notifications list | test &lt;channel&gt;</td>
            <td className="py-2.5 px-4 text-xs text-muted">List channels (no secrets) or send a test message to one by id or name.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz notifications list<br />ezz notifications test alerts</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">service install | uninstall | status | start | stop | restart | logs | repair | recover{" "}<VersionBadge kind="added" version="1.4.0" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Manage the native background service. Install, repair, recover, uninstall, update and runtime update need an Administrator PowerShell on Windows Server, or sudo on Linux.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz service install<br />ezz service status<br />ezz service start<br />ezz service stop<br />ezz service restart<br />ezz service logs<br />ezz service repair<br />ezz service recover<br />ezz service uninstall</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">operator status | install | start | stop | restart | logs | uninstall{" "}<VersionBadge kind="added" version="1.4.11" />{" "}<VersionBadge kind="changed" version="1.4.12" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Windows Server only, optional operator helper. <code className={C}>status</code> and <code className={C}>logs</code> need no elevation; <code className={C}>install</code>, <code className={C}>start</code>, <code className={C}>stop</code>, <code className={C}>restart</code> and <code className={C}>uninstall</code> need an Administrator PowerShell. <code className={C}>--json</code> and <code className={C}>logs --lines N</code> are supported. Uninstall removes the task and <code className={C}>&lt;dataDir&gt;/operator-helper/</code> only.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz operator status<br />ezz operator install<br />ezz operator logs --lines 100<br />ezz operator restart<br />ezz operator uninstall</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">hub connect | status | unlink{" "}<VersionBadge kind="added" version="1.4.0" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Pair with a Hub, show the pairing without secrets, or unlink locally.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz hub connect &lt;link&gt;<br />ezz hub status<br />ezz hub unlink --yes</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">runtime status | update{" "}<VersionBadge kind="added" version="1.4.0" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Show the Node the service is pinned to, or move the service to another Node with rollback.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz runtime status<br />ezz runtime update</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">update{" "}<VersionBadge kind="added" version="1.4.0" />{" "}<VersionBadge kind="changed" version="1.4.11" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Update Easy DevOps itself and restart the service, with rollback.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz update</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">cleanup{" "}<VersionBadge kind="added" version="1.4.0" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">List reclaimable files and remove the ones you choose; <code className={C}>--days N</code> sets the log age (default 14).</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz cleanup --days 30</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">uninstall{" "}<VersionBadge kind="added" version="1.4.0" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Does nothing without <code className={C}>--purge</code>. With <code className={C}>--purge</code> exports a backup, then removes the service, runtime and data; nginx, sites and certificates stay.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz uninstall --purge</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">dashboard setup-code{" "}<VersionBadge kind="added" version="1.4.0" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Issue a new first-run setup code, printed to the local terminal only.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz dashboard setup-code</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">system-info</td>
            <td className="py-2.5 px-4 text-xs text-muted">Print detected OS, Node and nginx information and exit.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz system-info</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">daemon{" "}<VersionBadge kind="added" version="1.4.0" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Run the background worker in the foreground for debugging; no web port.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz daemon</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 font-mono text-xs text-primary whitespace-nowrap">--dash | --dev | --classic-ui{" "}<VersionBadge kind="added" version="1.4.0" /></td>
            <td className="py-2.5 px-4 text-xs text-muted">Run the dashboard in this terminal; <code className={C}>--dev</code> uses <code className={C}>.dev-data</code>; <code className={C}>--classic-ui</code> serves the old page for one run.</td>
            <td className="py-2.5 px-4 font-mono text-[11px] text-foreground">ezz --dash<br />ezz --dev --dash<br />ezz --dash --classic-ui</td>
          </tr>
        </tbody>
      </table>

      <h2 id="applied-pending" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Applied, saved and pending output{" "}<VersionBadge kind="added" version="1.4.11" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Every command that writes an nginx file uses the same pipeline — backup, write,{" "}
        <code className={C}>nginx -t</code>, reload, confirm — and distinguishes the three outcomes.
        JSON output carries <code className={C}>saved</code>, <code className={C}>applied</code>,{" "}
        <code className={C}>reloaded</code>, <code className={C}>pendingApply</code>,{" "}
        <code className={C}>restored</code>, <code className={C}>warnings</code> and{" "}
        <code className={C}>output</code> where they apply.
      </p>
      <table className="w-full text-sm border-collapse mb-8">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Outcome</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What it says</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Exit code / JSON</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-2.5 px-4 text-xs font-semibold text-foreground align-top">Applied</td>
            <td className="py-2.5 px-4 text-xs text-muted">The test passed and nginx reloaded the change. Any pending marker is cleared. Examples: <code className={C}>Applied — nginx reloaded</code>, <code className={C}>Added domain &quot;…&quot;. Applied — nginx reloaded</code>.</td>
            <td className="py-2.5 px-4 text-xs text-muted"><code className={C}>0</code>; <code className={C}>applied: true, reloaded: true, saved: true</code>.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 text-xs font-semibold text-foreground align-top">Saved; nginx not running</td>
            <td className="py-2.5 px-4 text-xs text-muted">The file passed <code className={C}>nginx -t</code> and is used when nginx starts. The line says <code className={C}>Saved; nginx is not running, it will use this when it starts</code>.</td>
            <td className="py-2.5 px-4 text-xs text-muted"><code className={C}>0</code>; <code className={C}>saved: true, applied: false, reloaded: false, pendingApply: {"{"} reason: &quot;nginx_stopped&quot; {"}"}</code>.</td>
          </tr>
          <tr>
            <td className="py-2.5 px-4 text-xs font-semibold text-foreground align-top">Saved but not applied</td>
            <td className="py-2.5 px-4 text-xs text-muted">The test passed, the reload failed (or the service was unreachable). The tested change stays on disk. The error says <code className={C}>Saved, but nginx did not take it — reload failed: …</code> and <code className={C}>Saved changes not applied yet — nginx has not reloaded them (&lt;reason&gt;). Run: ezz nginx reload</code>. The dashboard banner and <code className={C}>ezz nginx status</code> show the same.</td>
            <td className="py-2.5 px-4 text-xs text-muted"><code className={C}>1</code>; <code className={C}>saved: true, applied: false, reloaded: false, pendingApply</code> with <code className={C}>reason: &quot;reload_failed&quot;</code> or <code className={C}>&quot;service_unreachable&quot;</code>.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-2.5 px-4 text-xs font-semibold text-foreground align-top">Rejected by nginx -t</td>
            <td className="py-2.5 px-4 text-xs text-muted">Previous bytes restored byte for byte and nginx not reloaded. The error includes nginx&apos;s output and <code className={C}>(previous config restored)</code>.</td>
            <td className="py-2.5 px-4 text-xs text-muted"><code className={C}>1</code>; <code className={C}>saved: false, applied: false, reloaded: false, restored: true</code>.</td>
          </tr>
        </tbody>
      </table>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <code className={C}>nginx -t</code> warnings never fail a command and are shown separately:{" "}
        <code className={C}>nginx accepted the configuration with N warnings:</code> followed by the{" "}
        <code className={C}>[warn]</code> lines. Results carry them as <code className={C}>warnings</code>.
        Actions that need explicit confirmation — <code className={C}>nginx owner-fix</code>,{" "}
        <code className={C}>nginx startup-cleanup</code>,{" "}
        <code className={C}>nginx secure-dir</code>,{" "}
        <code className={C}>nginx conflicts resolve</code> and <code className={C}>ssl take-over</code> —
        take <code className={C}>--confirm</code>; <code className={C}>--yes</code> never implies it.
      </p>

      <div className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">flags that need your explicit word</div>
        <p className="text-muted leading-relaxed mb-2">
          <code className={C}>--yes</code> answers ordinary yes/no confirmations. It never implies the
          answers that change service availability, move nginx or configs, or change the
          server&apos;s default site:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-muted leading-relaxed">
          <li><code className={C}>--yes</code> does not allow nginx to be stopped. Pass <code className={C}>--allow-stop</code> with <code className={C}>ssl issue</code> or <code className={C}>ssl renew</code> for that, and only for the brief standalone challenge stop.</li>
          <li><code className={C}>--yes</code> does not disable the distribution default site. Pass <code className={C}>--disable-distro-default</code> with <code className={C}>nginx reject-unknown on</code>.</li>
          <li><code className={C}>--yes</code> does not overwrite a hand-edited nginx config. Pass <code className={C}>--overwrite</code> with <code className={C}>domains edit</code> or <code className={C}>domains rewrite</code>; your manual version is kept as a backup first.</li>
          <li><code className={C}>--yes</code> does not choose how to delete a certificate in use. Pass <code className={C}>--in-use=renew|replace|remove-https|refuse</code>, and <code className={C}>--replacement &lt;certificate&gt;</code> with replace.</li>
          <li><code className={C}>--yes</code> does not confirm <code className={C}>nginx owner-fix</code>, <code className={C}>nginx startup-cleanup</code>, <code className={C}>nginx secure-dir</code>, <code className={C}>nginx conflicts resolve</code> or <code className={C}>ssl take-over</code>. Pass <code className={C}>--confirm</code>.</li>
        </ul>
      </div>

      <h2 id="flags" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Commands and global flags
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Everything below is non-interactive and safe in scripts. The same list is on the{" "}
        <a href="/docs/commands">Command Reference</a> page.
      </p>
      <table className="w-full text-sm border-collapse mb-8">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Command / flag</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What it does</th>
          </tr>
        </thead>
        <tbody>
          {flags.map((item, index) => (
            <tr key={item.flag} className={index % 2 === 1 ? "bg-primary/[0.015]" : ""}>
              <td className="py-2.5 px-4 font-mono text-xs font-semibold text-primary whitespace-nowrap">{item.flag}{item.badges ? <>{" "}{item.badges}</> : null}</td>
              <td className="py-2.5 px-4 text-xs text-muted leading-relaxed">{item.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="rounded-xl border border-border bg-surface p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">tip</div>
        <p className="text-muted leading-relaxed">
          Developing Easy DevOps itself? <code className={C}>npm run dev</code> launches the menu
          against <code className={C}>.dev-data</code>, and <code className={C}>ezz --dev --dash</code>{" "}
          serves the dashboard from the same isolated directory. Your installed configuration is
          never touched.
        </p>
      </div>

      <DocsPagination
        prev={{ title: "Quick Start", href: "/docs/quickstart", section: "Getting Started" }}
        next={{ title: "Command Reference", href: "/docs/commands", section: "Using the CLI" }}
      />
    </DocPage>
  );
}
