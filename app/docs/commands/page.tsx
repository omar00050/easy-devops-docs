import type { Metadata } from "next";
import { latestVersion } from "@/lib/version";
import DocsPagination from "@/components/DocsPagination";
import CmdTable, { type CmdGroup } from "@/components/CmdTable";
import CodeBlock from "@/components/CodeBlock";
import DocPage from "@/components/DocPage";

export const metadata: Metadata = {
  title: "Command Reference",
  description:
    "The real Easy DevOps CLI map: main menu, Nginx, SSL, domain and Node.js sub-menus, service, operator helper, Windows Server features and runtime commands, settings, and every global flag.",
  keywords: ["easy-devops commands", "DevOps CLI reference", "Nginx CLI commands", "SSL CLI commands", "domain manager CLI", "ezz operator", "ezz operator install --dry-run", "ezz server status", "ezz server enable-all", "ezz server enable-all --undo", "ezz nginx owner-fix", "ezz nginx secure-dir", "ezz ssl unmanaged", "ezz domains rewrite"],
  alternates: { canonical: "/docs/commands" },
  openGraph: {
    type: "article",
    url: "/docs/commands",
    siteName: "Easy DevOps",
    title: "Command Reference",
    description:
      "Every CLI command and sub-command in one reference — menu map, Nginx, SSL, domains, Node.js, service, runtime and settings.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Command Reference",
    description:
      "Every CLI command and sub-command in one reference — menu map, Nginx, SSL, domains, Node.js, service, runtime and settings.",
  },
};

const groups: CmdGroup[] = [
  {
    title: "Main Menu Options",
    commands: [
      { name: "Node.js Manager", description: "Switch Node versions, manage global packages, update npm." },
      { name: "Nginx Manager", description: "Start, stop, reload or restart nginx, test config, view error log, install nginx." },
      { name: "SSL Manager", description: "Create a certificate, renew one, renew everything expiring within 30 days." },
      { name: "Domain Manager", description: "List, add, edit, enable/disable, delete reverse proxy configs." },
      { name: "Hub", description: "Connect this server to an Easy DevOps Hub, show the agent state, or unlink it." },
      { name: "Open Dashboard", description: "Start the web dashboard (React UI served by the Express + Socket.io server), open it, or stop it." },
      { name: "Settings", description: "Port, authentication, listener compatibility information, directories, ACME email, auto-renew, deployments folder and Linux permissions." },
      { name: "Check for Updates", description: "Checks the npm registry for a new version of easy-devops and installs it." },
      { name: "Exit", description: "Exit the CLI gracefully. Press Ctrl+C at any time." },
    ],
  },
  {
    title: "Commands and Lifecycle",
    commands: [
      { name: "service install", description: "Install the native background service (systemd / Windows service / Startup launcher) and enable it.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "service status", description: "Show whether the service is installed, running, and whether it starts on boot or logon. Windows Server also prints the live service account (and when it differs from the XML: configured as <xml account>, running as <live account>).", badges: [{ kind: "added", version: "1.4.0" }, { kind: "changed", version: "1.4.13" }] },
      { name: "service start", description: "Start the service now.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "service stop", description: "Stop it until the next logon or boot (temporary).", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "service restart", description: "Stop and start the service in one step.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "service logs", description: "Print recent service output and error log lines.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "service repair", description: "Rewrite the service definition, re-pin the runtime and restart it after an interrupted update. Since 1.4.14 it resolves Windows PowerShell 5.1 correctly and falls back to schtasks /End + recorded helper PIDs if the process list cannot be read; since 1.4.15 it refreshes the helper (copying the stamped pipe-host.ps1) before starting it again, stops/starts the helper once and verifies it is running.", badges: [{ kind: "added", version: "1.4.0" }, { kind: "changed", version: "1.4.15" }] },
      { name: "service uninstall", description: "Remove the service definition. Data and certificates are kept.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "operator status|install [--dry-run]|start|stop|restart|logs|uninstall", description: "Windows Server optional operator helper. --dry-run validates and prints the task definition, account and launch target without registering anything (Windows Server only). Status, logs and --dry-run need no elevation; install/start/stop/restart/uninstall need an Administrator PowerShell. Since 1.4.13 the helper accepts the live service account (its SID, plus NT SERVICE\\EasyDevOps); since 1.4.15 the pipe host also identifies the service by GetNamedPipeClientProcessId (daemon PID + HMAC) and refuses a stale pipe-host.ps1 stamp. Status prints running, service connected or running, service not connected: <reason>; stop ends the task, stops the helper node.exe and pipe host and verifies they are gone. Logs takes --lines N; all accept --json.", badges: [{ kind: "added", version: "1.4.11" }, { kind: "changed", version: "1.4.12" }, { kind: "changed", version: "1.4.13" }, { kind: "changed", version: "1.4.15" }] },
      { name: "server status", description: "Windows Server only: print each optional feature on/off (operator helper, nginx managed by the service, Start nginx with the service, nginx owner, nginx Startup entries) and whether all are on. On Linux and Windows Personal it says the features are not needed and changes nothing. Accepts --json.", badges: [{ kind: "added", version: "1.4.12" }] },
      { name: "server enable-all [--undo] [--confirm]", description: "Windows Server only: enable the operator helper, both service-owned nginx settings, the nginx owner fix (sites down a few seconds) and move nginx Startup entries into the backup folder. Shows a summary and asks to confirm (--confirm for scripts; --yes never confirms). Runs independent steps and prints ok / skipped / failed + fix per step. --undo restores the 1.4.11 state; needs an Administrator PowerShell. Accepts --json.", badges: [{ kind: "added", version: "1.4.12" }] },
      { name: "runtime status", description: "Show the pinned Node runtime and the Node versions available from the live lookup.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "runtime update", description: "Move the service to a newer Node, with rollback if it fails.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "daemon", description: "Run the background worker in the foreground for debugging. No web port is opened.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "update", description: "Update Easy DevOps itself, then restart the service.", badges: [{ kind: "added", version: "1.4.0" }, { kind: "changed", version: "1.4.11" }] },
      { name: "cleanup", description: "List reclaimable files (runtime backups, old logs, stale locks, nginx .bak files, PM2 logs, Node versions) and remove the ones you choose. Use --days N for the log age.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "uninstall", description: "Remove Easy DevOps. Needs --purge to do anything; the data directory is exported as a backup first.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "dashboard setup-code", description: "Issue a new first-run setup code, printed to the local terminal only.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "hub connect <link>", description: "Pair with a Hub using the command from its \"From the CLI\" option. The one-time link lasts five minutes, works once, and rotates the server's secret.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "hub status", description: "Show the Hub origin, server id, granted permissions and the agent state. Never prints the secret.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "hub unlink", description: "Remove the local pairing. Add --yes in a script. The Hub keeps the server listed as offline until it is deleted there.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "system-info", description: "Print detected system info (OS, Node, nginx) and exit." },
    ],
  },
  {
    title: "Global Flags",
    commands: [
      { name: "--dash", description: "Start the web dashboard in the foreground and print its URL. Ctrl+C stops it cleanly.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "--dev", description: "Use an isolated data directory (.dev-data in the project), so development never touches the installed configuration. Combines with --dash.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "--classic-ui", description: "Serve the old EJS dashboard instead of the React one, for one run. Temporary fallback.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "--purge", description: "With uninstall: remove the service, the pinned runtime and the data directory, after exporting a backup.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "--days N", description: "With cleanup: treat logs older than N days as reclaimable (default 14).", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "--yes", description: "Answer confirmations yes. For scripts; uninstall --purge still prints what it will do. Never confirms stopping nginx (--allow-stop), disabling a distribution default site (--disable-distro-default), or nginx owner-fix, nginx startup-cleanup, nginx secure-dir, nginx conflicts resolve, ssl take-over and server enable-all (including --undo) (--confirm).", badges: [{ kind: "changed", version: "1.4.12" }] },
      { name: "--confirm", description: "Confirm nginx owner-fix, nginx startup-cleanup, nginx secure-dir, nginx conflicts resolve, ssl take-over or server enable-all (with or without --undo) instead of being asked. Never implied by --yes.", badges: [{ kind: "added", version: "1.4.11" }] },
      { name: "--undo", description: "With server enable-all: undo every Windows Server feature and restore the 1.4.11 state (moved Startup entries, nginx handed back, settings off, helper uninstalled; PM2 apps, nginx config and certificates untouched). Shows a summary and asks for confirmation; --confirm for scripts (--yes never confirms).", badges: [{ kind: "added", version: "1.4.12" }] },
      { name: "--dry-run", description: "With operator install: validate and print the operator helper task definition, account and launch target without creating, registering or changing anything. Needs no elevation and is Windows Server only.", badges: [{ kind: "added", version: "1.4.12" }] },
      { name: "--json", description: "Print one JSON document and nothing else; exit 0 or 1.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "--allow-stop", description: "With ssl issue|renew: allow a brief nginx stop for the standalone ACME challenge. Never implied by --yes.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "--all", description: "With ssl renew: renew every certificate expiring within 30 days.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "--overwrite", description: "With domains edit: replace a hand-edited nginx config (the manual version is kept as a backup first).", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "--disable-distro-default", description: "With nginx reject-unknown on: back up and disable the distribution default site. Never implied by --yes.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "--in-use <choice>", description: "With ssl delete on a certificate in use: renew | replace | remove-https | refuse.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "--replacement <certificate>", description: "With ssl delete --in-use=replace: the certificate that replaces the one being deleted.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "--lines N", description: "With deploy logs or processes logs: number of lines.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "-h, --help", description: "Show the full command help." },
      { name: "-v, --version", description: "Print the installed version and exit." },
    ],
  },
  {
    title: "Scripted Commands",
    commands: [
      { name: "domains list", description: "List domains (--json for scripts). Actions: list, add, edit <name>, enable <name>, disable <name>, delete <name>, rewrite <name> (rewrite the nginx file from stored settings; --overwrite for a hand-edited file).", badges: [{ kind: "added", version: "1.4.10" }, { kind: "changed", version: "1.4.11" }] },
      { name: "ssl list", description: "List certificates, expiry, served certificate and its reason, failing renewals and unmanaged certificates. Actions: list, issue <domain>, renew <domain>, renew --all, delete <domain>, unmanaged, take-over <file|domain> [--confirm] [--domain <name>].", badges: [{ kind: "added", version: "1.4.10" }, { kind: "changed", version: "1.4.11" }] },
      { name: "nginx ...", description: "Control nginx and the unknown-domain catch-all. Actions: status, start, stop, restart, reload, test, reject-unknown on|off, config backups <file>, config restore <file> <id>, conflicts [resolve <name> <file> --confirm], owner-fix [--confirm], startup-cleanup [--confirm], secure-dir [--confirm].", badges: [{ kind: "added", version: "1.4.10" }, { kind: "changed", version: "1.4.11" }, { kind: "changed", version: "1.4.19" }, { kind: "changed", version: "1.4.20" }] },
      { name: "operator ...", description: "Windows Server optional operator helper. Actions: status, install [--dry-run], start, stop, restart, logs [--lines N], uninstall. Accepts the live service account (SID) in addition to NT SERVICE\\EasyDevOps; since 1.4.15 identifies the service by daemon PID + HMAC when impersonation cannot read a SYSTEM client, falls back to HMAC alone with one log line when identity/PID cannot be read, and refuses a stale pipe-host.ps1 stamp. Status prints running, service connected or running, service not connected: <reason>; stop stops the helper node.exe and pipe host and verifies them gone. --dry-run validates and prints the task definition, account and launch target without registering anything (no elevation). All accept --json.", badges: [{ kind: "added", version: "1.4.11" }, { kind: "changed", version: "1.4.12" }, { kind: "changed", version: "1.4.13" }, { kind: "changed", version: "1.4.15" }] },
      { name: "server ...", description: "Windows Server optional features (not needed on Linux and Windows Personal; changes nothing there). Actions: status, enable-all [--undo] [--confirm]. enable-all shows a summary and asks to confirm; --confirm for scripts, --yes never confirms. Runs four independent steps and prints ok / skipped / failed + fix per step; --undo restores the 1.4.11 state (restores moved Startup entries, hands nginx back, turns both settings off, uninstalls the helper; PM2 apps, nginx config and certificates untouched). Needs an Administrator PowerShell. All accept --json.", badges: [{ kind: "added", version: "1.4.12" }] },
      { name: "deploy list", description: "Manage deployments. Actions: list, create, run <app>, rollback <app>, logs <app>, status <app>. Secrets are never printed.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "processes list", description: "Manage PM2 processes. Actions: list, start <name>, stop <name>, restart <name>, logs <name>, boot-restore on|off|status.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "notifications list", description: "Notification channels. Actions: list, test <channel>.", badges: [{ kind: "added", version: "1.4.10" }] },
      { name: "service status", description: "Install and manage the native background service. Actions: install, uninstall, status, start, stop, restart, logs, repair (and recover). Windows Server status prints Service account: <live account> and, when it differs from the XML, configured as <xml account>, running as <live account> (information only). Uninstall, repair, install and update stop a running operator helper before touching runtime\\node.exe and start it again afterwards; uninstall leaves it stopped and says so. Since 1.4.14 repair resolves Windows PowerShell 5.1 correctly; if the helper process list cannot be read it falls back to schtasks /End plus the PIDs in status.json and verifies runtime\\node.exe is replaceable, so a listing failure never fails repair by itself. Since 1.4.15 repair refreshes the helper (copying the stamped pipe-host.ps1) before starting it once, and PM2 refusals name the live account and say the helper is installed but not running instead of asking to install it.", badges: [{ kind: "added", version: "1.4.0" }, { kind: "changed", version: "1.4.13" }, { kind: "changed", version: "1.4.14" }, { kind: "changed", version: "1.4.15" }] },
      { name: "runtime status", description: "The Node runtime the service is pinned to. Actions: status, update.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "update", description: "Update Easy DevOps itself, then restart the service. On Windows the npm step runs in a detached worker; the next ezz start prints the result.", badges: [{ kind: "added", version: "1.4.0" }, { kind: "changed", version: "1.4.11" }] },
      { name: "cleanup", description: "List reclaimable files (runtime backups, old logs, stale locks, nginx .bak files) and remove the ones you choose.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "uninstall", description: "Remove Easy DevOps. Needs --purge to do anything.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "dashboard setup-code", description: "Issue a new first-run setup code.", badges: [{ kind: "added", version: "1.4.0" }] },
    ],
  },
  {
    title: "Nginx Manager Sub-commands",
    commands: [
      { name: "Reload nginx", description: "Tests config, then sends a graceful reload. Shown while nginx is running." },
      { name: "Restart nginx", description: "Tests config, then a full stop/start. Shown while nginx is running." },
      { name: "Stop nginx", description: "Stop nginx. Shown while nginx is running." },
      { name: "Start nginx", description: "Start an installed but stopped nginx." },
      { name: "Test config", description: "Runs nginx -t and displays the result." },
      { name: "View error log", description: "Shows the last 50 lines of the nginx error log." },
      { name: "Install nginx", description: "Linux: apt-get update, then apt-get install nginx. Windows: downloads the current stable build from nginx.org and extracts it into nginxDir (winget is not used).", badges: [{ kind: "changed", version: "1.4.20" }] },
    ],
  },
  {
    title: "Domain Manager Sub-commands",
    commands: [
      { name: "List Domains", description: "Show all configured domains in a table with status." },
      { name: "Add Domain", description: "Interactive prompts for domain configuration, including SSL and optional certificate creation." },
      { name: "Edit Domain", description: "Modify existing domain settings." },
      { name: "Enable / Disable", description: "Toggle domain on/off without deleting the config." },
      { name: "Delete Domain", description: "Remove a domain and its nginx config." },
    ],
  },
  {
    title: "SSL Manager Sub-commands",
    commands: [
      { name: "Create new certificate", description: "Issue a new Let's Encrypt certificate via HTTP-01 or DNS-01 challenge." },
      { name: "Renew a certificate", description: "Select and renew a specific certificate by domain." },
      { name: "Renew all expiring (< 30 days)", description: "Batch-renew all certificates expiring within 30 days." },
    ],
  },
  {
    title: "Node.js Manager Sub-commands",
    commands: [
      { name: "Switch Node version", description: "Fetch the available LTS versions live from nvm, then switch to the selected one." },
      { name: "Manage global packages", description: "Install, uninstall, or list globally installed npm packages." },
      { name: "Update npm", description: "Update npm to the latest version." },
    ],
  },
  {
    title: "Hub Sub-commands",
    commands: [
      { name: "Connect / re-pair", description: "Paste the one-time command's link (or a full ezops:// string). It is fetched once, saved, and the agent's own state is shown when it reports.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "Status", description: "The Hub origin, server id, how many permissions are granted and the agent state, without any secret.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "Unlink", description: "Remove the pairing on this server. The Hub keeps the server row until it is deleted there.", badges: [{ kind: "added", version: "1.4.0" }] },
    ],
  },
  {
    title: "Settings Sub-commands",
    commands: [
      { name: "Dashboard Port", description: "Set the port the web dashboard listens on (default: 6443)." },
      { name: "Dashboard Auth", description: "Require a password, or run without one when the dashboard listens on this machine only.", badges: [{ kind: "added", version: "1.4.0" }] },
      { name: "Listen On", description: "Shows that the dashboard is loopback-only. Remote access uses a local HTTPS reverse proxy or authenticated tunnel.", badges: [{ kind: "changed", version: "1.4.5" }] },
      { name: "Nginx Directory", description: "Set the nginx installation path (nginxDir)." },
      { name: "SSL Directory", description: "Set the SSL certificate storage root (sslDir)." },
      { name: "ACME Email", description: "Set the email used for Let's Encrypt account registration. Required before a certificate can be issued." },
      { name: "SSL Auto-Renew", description: "Turn background HTTP-01 renewal on or off and set the window (1–30 days, default 7)." },
      { name: "Deployments Folder", description: "Where new deployed apps are created. Changing it does not move existing apps." },
      { name: "Setup Linux Permissions", description: "Linux only. Prints and runs the exact commands that install /etc/sudoers.d/easy-devops. sudo asks for your password in this terminal; Easy DevOps never sees it. The rule grants exactly five systemctl nginx commands.", badges: [{ kind: "changed", version: "1.4.5" }] },
    ],
  },
];

const C = "font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded";

export default async function CommandsPage() {
  const version = await latestVersion();
  const versionLabel = version ? `  v${version}` : "";

  return (
    <DocPage
      section="Using the CLI"
      title="Command Reference"
      description={
        <>
          Launch with <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">easy-devops</code> or the short alias <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">ezz</code> — both are registered as npm bin commands and do the same thing. Select an option with arrow keys, then follow the sub-menu prompts.
        </>
      }
    >

      <h2 id="cli-banner" className="text-xl font-bold mt-10 mb-4 text-foreground">CLI Banner</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The real banner prints your machine&apos;s detected nginx and Node versions, not a fixed pair.
        The example below shows the shape; the values differ on your server.
      </p>
      <CodeBlock lang="text" filename="terminal (example output)">{`  ███████╗███████╗     Easy DevOps${versionLabel}
  ██╔════╝╚════██╗     ─────────────────────
  █████╗      ██╔╝     CLI & Web Dashboard
  ██╔══╝     ██╔╝      Nginx · SSL · Domains · Node.js
  ███████╗ ██████╗
  ╚══════╝ ╚═════╝

  nginx: <detected> | ACME: acme-client | node: <detected>

? Select an option:
❯ 📦 Node.js Manager
  🌐 Nginx Manager
  🔒 SSL Manager
  🔗 Domain Manager
  🔌 Hub
  🎛️ Open Dashboard
  ⚙️ Settings
  🔄 Check for Updates
  ✖ Exit`}</CodeBlock>

      <h2 id="commands" className="prose-heading-3 text-foreground">All Commands</h2>
      <CmdTable groups={groups} />

      <div className="mt-8 rounded-xl border border-border bg-surface p-5 text-sm">
        <p className="font-bold text-foreground mb-1">Scripted commands</p>
        <p className="text-muted leading-relaxed">
          The same operations are available without the menu:{" "}
          <code className={C}>ezz domains</code>, <code className={C}>ezz ssl</code>,{" "}
          <code className={C}>ezz nginx</code>, <code className={C}>ezz operator</code>,{" "}
          <code className={C}>ezz server</code>, <code className={C}>ezz deploy</code>,{" "}
          <code className={C}>ezz processes</code> and{" "}
          <code className={C}>ezz notifications</code>. Writes that change nginx report{" "}
          <code className={C}>Applied — nginx reloaded</code>, saved-while-stopped, or saved but not
          applied with a pending note; see{" "}
          <a href="/docs/cli#applied-pending" className="text-primary hover:underline">Applied, saved
          and pending output</a>. Deployments can also be managed from the dashboard&apos;s
          Deployments page, from a GitHub Action through the deploy hook, or from the Hub. See the{" "}
          <a href="/docs/cli#automation" className="text-primary hover:underline">CLI Interface</a>{" "}
          page for one example of every command and flag.
        </p>
      </div>

      <DocsPagination
        prev={{ title: "CLI Interface", href: "/docs/cli", section: "Using the CLI" }}
        next={{ title: "SSL Manager", href: "/docs/ssl", section: "Using the CLI" }}
      />
    </DocPage>
  );
}
