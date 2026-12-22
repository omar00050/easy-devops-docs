import type { Metadata } from "next";
import DocsPagination from "@/components/DocsPagination";
import DocPage from "@/components/DocPage";
import CodeBlock from "@/components/CodeBlock";
import VersionBadge from "@/components/VersionBadge";

export const metadata: Metadata = {
  title: "How Easy DevOps runs on Windows Server",
  description:
    "Why Easy DevOps runs as a Windows service under the limited NT SERVICE\\EasyDevOps account, who owns nginx on Windows Server, the opt-in operator helper (task XML and dry-run), turning on every optional feature with ezz server enable-all, which actions need an Administrator, and how Startup entries and saved-not-applied changes work.",
  keywords: [
    "Easy DevOps Windows Server",
    "NT SERVICE\\EasyDevOps",
    "Windows service account",
    "operator helper",
    "Windows Server operator helper",
    "operator install --dry-run",
    "operator task XML",
    "ezz server status",
    "ezz server enable-all",
    "server enable-all undo",
    "Windows Server features",
    "Windows Server mode",
    "PM2 Windows Server",
    "nginx owner Windows Server",
    "nginx managed by the service",
    "nginxStartWithService",
    "nginx Startup folder",
    "Saved changes not applied yet",
    "Easy DevOps service account",
  ],
  alternates: { canonical: "/docs/windows-server" },
  openGraph: {
    type: "article",
    url: "/docs/windows-server",
    siteName: "Easy DevOps",
    title: "How Easy DevOps runs on Windows Server",
    description:
      "Why the daemon is a Windows service under a limited account, who owns nginx, the opt-in operator helper, and which actions need an Administrator.",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Easy DevOps runs on Windows Server",
    description:
      "Why the daemon is a Windows service under a limited account, who owns nginx, the opt-in operator helper, and which actions need an Administrator.",
  },
};

const C = "font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded";

export default function WindowsServerPage() {
  return (
    <DocPage
      section="Operations"
      title="How Easy DevOps runs on Windows Server"
      description="On Windows Server, Easy DevOps runs as a Windows service under a limited account. That keeps the server safe and always on - and it means the service is not you. Here is who owns nginx, the optional operator helper that bridges the two accounts, and what needs an Administrator."
    >
      <h2 id="why-service" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Why the daemon is a Windows service under a limited account{" "}
        <VersionBadge kind="added" version="1.4.0" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        In Windows Server mode, Easy DevOps has two parts, and they run as two different accounts:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          <strong className="text-foreground">The background service</strong> runs{" "}
          <code className={C}>ezz daemon</code> as the real Windows service{" "}
          <code className={C}>EasyDevOps</code>, under the virtual account{" "}
          <code className={C}>NT SERVICE\EasyDevOps</code>. It has no password, no desktop and no
          profile of yours. It starts at boot and stays on.
        </li>
        <li>
          <strong className="text-foreground">You (the administrator)</strong> run the local
          dashboard, the CLI and your own PM2 from your own account. That is the account that
          installed the service.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The daemon runs all the time on purpose: it watches domains and certificates, sends
        notifications, runs automatic certificate renewal, and stays connected to the Easy DevOps
        Hub so it can receive remote commands even when no terminal or browser is open. Because it
        is always on and reachable from outside, it gets the{" "}
        <strong className="text-foreground">least power it needs</strong> - not your administrator
        rights. It only has the folders and files Easy DevOps installed it with, plus an explicit
        grant to the nginx and SSL folders described below.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        The names, paths and permissions are the same as on the{" "}
        <a href="/docs/pm2-windows-server" className="text-primary hover:underline">
          PM2 on Windows Server
        </a>{" "}
        page. Nothing here asks for or stores a password.
      </p>

      <h2 id="known-issues-windows-server" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Known issues on Windows Server{" "}
        <VersionBadge kind="added" version="1.4.15" />{" "}
        <VersionBadge kind="changed" version="1.4.16" />{" "}
        <VersionBadge kind="changed" version="1.4.17" />{" "}
        <VersionBadge kind="changed" version="1.4.18" />{" "}
        <VersionBadge kind="changed" version="1.4.19" />{" "}
        <VersionBadge kind="changed" version="1.4.20" />
      </h2>
      <div className="mb-6 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">warning</div>
        <p className="text-muted leading-relaxed">
          <strong className="text-foreground">1.4.12 – 1.4.14 on Windows Server are not recommended.</strong>{" "}
          Upgrade to 1.4.20 or later; 1.4.15 still fails PowerShell scripts inside deploy steps through the helper,
          1.4.16 refuses Hub process actions and restarts of apps deployed through the helper, 1.4.17 and
          earlier do not bring PM2 apps back after a reboot without sign-in, and before 1.4.20 ordinary
          local users could add files to (or, before 1.4.19, replace files in) <code className={C}>C:\nginx</code>.
        </p>
      </div>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-4">
        <li>
          <strong className="text-foreground">1.4.12:</strong> the operator helper installs but cannot
          connect when the service runs as LocalSystem (Hub deploys and process actions stay refused).
        </li>
        <li>
          <strong className="text-foreground">1.4.13:</strong>{" "}
          <code className={C}>ezz service repair</code> fails (&quot;could not list the operator helper
          processes ... powershell.exe ENOENT&quot;). Workaround: upgrade with npm (below).
        </li>
        <li>
          <strong className="text-foreground">1.4.14:</strong> repair works, but the helper still cannot
          connect (&quot;could not read the client identity&quot;).
        </li>
        <li>
          <strong className="text-foreground">1.4.15:</strong> PowerShell scripts in deploy steps fail
          with <code className={C}>Program ... failed to run: The operation attempted is not supported</code>{" "}
          (native programs launched from a step&apos;s PowerShell script, and Turbopack loader children);
          fixed in 1.4.16.
        </li>
        <li>
          <strong className="text-foreground">1.4.16:</strong> Hub restart (or stop/start) of a helper-deployed
          app is refused with{" "}
          <code className={C}>
            &quot;…&quot; belongs to OS user &quot;…&quot;, not &quot;SYSTEM&quot;. PM2 keeps a separate process
            list per user. Sign in as that user to control it.
          </code>{" "}
          — the owner check compared the app&apos;s PM2 owner with the service process&apos;s own username
          instead of routing by owner. Fixed in 1.4.17.
        </li>
        <li>
          <strong className="text-foreground">1.4.17 and earlier:</strong> PM2 apps and nginx do not come back
          after a reboot without sign-in; fixed in 1.4.18.{" "}
          <VersionBadge kind="changed" version="1.4.18" />
        </li>
        <li>
          <strong className="text-foreground">Before 1.4.19:</strong> any local user could replace{" "}
          <code className={C}>nginx.exe</code> in <code className={C}>C:\nginx</code> on Windows Server
          (and add a DLL or an included <code className={C}>.conf</code>), and since 1.4.18 nginx
          starts at boot as <code className={C}>SYSTEM</code>.{" "}
          <VersionBadge kind="added" version="1.4.19" />
        </li>
        <li>
          <strong className="text-foreground">1.4.19:</strong> the fix could not read{" "}
          <code className={C}>C:\nginx</code> on Windows Server and reported{" "}
          <code className={C}>C:\nginx: NOT fixed — the folder has no readable permission entries</code>{" "}
          (the SSL folder was fixed). Ordinary users could still create files and folders in{" "}
          <code className={C}>C:\nginx</code>. Fixed in 1.4.20. See{" "}
          <a href="#nginx-folder-permissions" className="text-primary hover:underline">
            nginx and SSL folder permissions
          </a>
          . From an Administrator PowerShell: <code className={C}>cd C:\</code>,{" "}
          <code className={C}>npm i -g easy-devops@1.4.20</code>,{" "}
          <code className={C}>ezz service repair</code>,{" "}
          <code className={C}>ezz service status</code>.{" "}
          <VersionBadge kind="added" version="1.4.20" />
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">1.4.15</strong> fixes the earlier connection issues: the pipe
        host identifies the service by its daemon process id (
        <code className={C}>GetNamedPipeClientProcessId</code>) and keeps the HMAC handshake, refuses a
        stale <code className={C}>pipe-host.ps1</code> copy, repairs by copying the new script before
        starting the helper once, and never says &quot;Install the operator helper&quot; when it is
        already installed. <strong className="text-foreground">1.4.16</strong> fixes deploy steps run
        through the helper: each step gets a real hidden console its children inherit, stdin is NUL, the
        operator&apos;s full environment and the app&apos;s Environment-tab values reach every step, and
        PowerShell script files (<code className={C}>powershell -NoProfile [-NonInteractive]
        -ExecutionPolicy Bypass -File scripts\&lt;name&gt;.ps1</code>) and batch files
        (<code className={C}>cmd /c scripts\&lt;name&gt;.cmd</code>) inside the release folder are
        allowed directly. Windows Server Hub deploys are not yet announced as stable.{" "}
        <strong className="text-foreground">1.4.17</strong> routes every action on a deployed app or PM2
        process by its owner (below), keeps the project&apos;s own log files from a failed release, and lets
        large or long builds (including Turbopack) run through the helper without losing their output.{" "}
        <strong className="text-foreground">1.4.18</strong> makes PM2 apps and nginx come back after a
        reboot without sign-in: the helper runs PM2 with the operator&apos;s own home and Node, verifies
        that every saved app is online, nginx starts at boot by default once in Server mode, and
        <code className={C}>ezz service status</code> lists reboot-readiness warnings (below).{" "}
        <VersionBadge kind="changed" version="1.4.17" />{" "}
        <VersionBadge kind="changed" version="1.4.18" />
      </p>
      <p className="text-sm text-muted leading-relaxed mb-3">
        <strong className="text-foreground">
          <code className={C}>ezz update</code> on Windows can fail with EBUSY
        </strong>{" "}
        when an <code className={C}>ezz --dash</code> window or another <code className={C}>ezz</code>{" "}
        process is open. Until that is fixed, upgrade with npm instead: close every ezz/dashboard window,
        then run these from an Administrator PowerShell:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`cd C:\\
npm i -g easy-devops@latest
ezz service repair`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-10">
        Linux and Windows Personal are not affected by these Windows Server issues.{" "}
        <VersionBadge kind="changed" version="1.4.15" />
      </p>

      <h2 id="nginx-folder-permissions" className="text-xl font-bold mt-10 mb-4 text-foreground">
        nginx and SSL folder permissions{" "}
        <VersionBadge kind="added" version="1.4.19" />{" "}
        <VersionBadge kind="changed" version="1.4.20" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Easy DevOps creates <code className={C}>C:\nginx</code> and the SSL folder under the drive
        root, so they inherit <code className={C}>C:\</code>&apos;s permissions. On Windows Server,{" "}
        <strong className="text-foreground">Users</strong> can create files and folders in them. On
        a Windows client, <strong className="text-foreground">Authenticated Users</strong> get
        Modify. Since 1.4.18 the service starts nginx at boot as <code className={C}>SYSTEM</code>,
        so a local user who replaces <code className={C}>nginx.exe</code>, drops a DLL or adds an
        included <code className={C}>.conf</code> gets SYSTEM rights.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        On Windows Server, <strong className="text-foreground">Users</strong> get inherited{" "}
        <code className={C}>(CI)(AD)</code> (create folders) and <code className={C}>(CI)(WD)</code>{" "}
        (create files) on every folder below <code className={C}>C:\</code>. They cannot change{" "}
        <code className={C}>nginx.exe</code> itself, but they can create files and folders in{" "}
        <code className={C}>C:\nginx</code> and every subfolder, for example a new{" "}
        <code className={C}>.conf</code> in <code className={C}>conf\conf.d</code> that nginx,
        started as SYSTEM, loads. Both are removed the same way; Users keep read and execute.
      </p>
      <CodeBlock lang="text" filename="ezz nginx secure-dir (Windows Server, dry run)">{`ezz nginx secure-dir
nginx and SSL folder permissions (dry run, nothing changed):
  C:\\nginx: ordinary users can add or change files here; --confirm fixes it
    Users can create files here (inherited 0x100002, on folders)
    Users can create folders here (inherited 0x100004, on folders)

To fix it, run this from an Administrator PowerShell: ezz nginx secure-dir --confirm`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">What it changes.</strong> For each configured folder, in
        this order:
      </p>
      <ol className="list-decimal pl-5 space-y-2 text-sm text-muted leading-relaxed mb-4">
        <li>
          Your account gets its own inherited Modify grant first, so you keep access from a normal
          window.
        </li>
        <li>
          <code className={C}>icacls &lt;dir&gt; /save /T</code> writes the current permissions to{" "}
          <code className={C}>&lt;data dir&gt;\acl-backups\&lt;name&gt;-&lt;timestamp&gt;.acl</code>{" "}
          (on Windows Server the data dir is <code className={C}>C:\ProgramData\easy-devops</code>).
        </li>
        <li>
          <code className={C}>/inheritance:d</code> copies the inherited entries.
        </li>
        <li>
          <code className={C}>/remove:g</code> removes only{" "}
          <strong className="text-foreground">Users</strong> and{" "}
          <strong className="text-foreground">Authenticated Users</strong>, and they get read and
          execute back (<code className={C}>(OI)(CI)RX</code>).
        </li>
        <li>
          Everything is read back by SID and checked, including that{" "}
          <code className={C}>NT SERVICE\EasyDevOps</code> still keeps its Modify grant (1.4.20).
          Windows applies the result to everything inside the folder. Any failed check restores the
          saved permissions automatically.
        </li>
      </ol>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">What it never touches.</strong> SYSTEM, Administrators,
        your account, the service account and CREATOR OWNER. It never uses <code className={C}>/reset</code> or{" "}
        <code className={C}>/inheritance:r</code>. Explicit write grants someone set on purpose, and
        files owned by another account, are reported for review and never changed.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        It refuses a drive root, an incomplete read (an error, a link/reparse point inside, or more
        than 20,000 entries), a non-elevated window, and a folder where your account has no access
        of its own yet.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Where it runs.</strong> Automatically in{" "}
        <code className={C}>ezz service install</code>,{" "}
        <code className={C}>ezz service repair</code> and the post-update step of{" "}
        <code className={C}>ezz update</code> (Windows Server mode). It never makes those commands
        fail; the result is recorded. By hand: <code className={C}>ezz nginx secure-dir</code> is a
        read-only check that exits 1 when something is open or needs a review, and{" "}
        <code className={C}>ezz nginx secure-dir --confirm</code> needs an Administrator PowerShell
        (it offers to relaunch elevated; it works in Windows Personal mode too).{" "}
        <code className={C}>--yes</code> never confirms it. <code className={C}>--json</code> prints
        one JSON document. On Linux it is not needed and prints{" "}
        <code className={C}>Not needed here</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">
          Reading the status line in <code className={C}>ezz service status</code> (Windows Server).
        </strong>
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-4">
        <li>
          <code className={C}>nginx folder permissions: ok (secured C:\nginx, C:\ssl)</code> — fixed
          by this run or an earlier one. Plain{" "}
          <code className={C}>nginx folder permissions: ok</code> means nothing needed changing.
        </li>
        <li>
          <code className={C}>nginx folder permissions: ordinary users may be able to change them — &lt;folder&gt;: &lt;reason&gt;</code>{" "}
          followed by the fix line{" "}
          <code className={C}>Run ezz nginx secure-dir --confirm from an Administrator PowerShell.</code>
        </li>
        <li>
          <code className={C}>review: &lt;path&gt; — &lt;group&gt;: &lt;why&gt;</code> lines: an
          explicit grant or a foreign owner to check by hand. <code className={C}>&lt;why&gt;</code>{" "}
          is one of <code className={C}>an explicit write grant on the folder itself</code>,{" "}
          <code className={C}>an explicit write grant inside the folder</code> or{" "}
          <code className={C}>owned by another account, which can grant itself access back</code>.
        </li>
        <li>
          <code className={C}>previous permissions saved to &lt;backup&gt;</code> when an automatic
          restore did not succeed.
        </li>
        <li>
          No line at all: the step has not run yet on this server. Run{" "}
          <code className={C}>ezz service repair</code>.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">
          Output of <code className={C}>ezz nginx secure-dir</code> per folder:
        </strong>
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-4">
        <li>
          <code className={C}>secured: ordinary users can no longer add or change files here</code>
        </li>
        <li>
          <code className={C}>ok: ordinary users cannot add or change files here</code>
        </li>
        <li>
          <code className={C}>not created yet</code>
        </li>
        <li>
          <code className={C}>needs a review by hand</code>
        </li>
        <li>
          <code className={C}>ordinary users can add or change files here; --confirm fixes it</code>
        </li>
        <li>
          <code className={C}>NOT fixed</code>
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-4">
        On a successful fix it prints{" "}
        <code className={C}>previous permissions saved to &lt;backup&gt;</code>. If an automatic
        restore fails it prints{" "}
        <code className={C}>restore by hand: icacls &quot;&lt;parent&gt;&quot; /restore &quot;&lt;backup&gt;&quot;</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Check it with icacls.</strong> Before,{" "}
        <code className={C}>icacls C:\nginx</code> shows{" "}
        <code className={C}>BUILTIN\Users:(I)(CI)(AD)</code> and{" "}
        <code className={C}>BUILTIN\Users:(I)(CI)(WD)</code>. After, Users shows only{" "}
        <code className={C}>BUILTIN\Users:(OI)(CI)(RX)</code> on the folder and{" "}
        <code className={C}>(I)(OI)(CI)(RX)</code> / <code className={C}>(I)(RX)</code> inside it.
        SYSTEM, Administrators, your account, <code className={C}>NT SERVICE\EasyDevOps</code> and
        CREATOR OWNER are still listed (no longer marked <code className={C}>(I)</code>, because
        inheritance was copied).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Undo the change.</strong> From an Administrator
        PowerShell, run{" "}
        <code className={C}>icacls &quot;&lt;parent&gt;&quot; /restore &quot;&lt;backup&gt;&quot;</code>,
        where <code className={C}>&lt;parent&gt;</code> is the folder&apos;s parent (
        <code className={C}>C:\</code> for <code className={C}>C:\nginx</code>) and{" "}
        <code className={C}>&lt;backup&gt;</code> is the path printed or shown in the status.
        Example:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`icacls "C:\\" /restore "C:\\ProgramData\\easy-devops\\acl-backups\\nginx-<timestamp>.acl"`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-10">
        Rolling back the npm package does not restore the old permissions. The next{" "}
        <code className={C}>ezz service repair</code> or update applies the fix again.
      </p>

      <h2 id="reboot-without-sign-in" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Sites come back after a reboot without sign-in{" "}
        <VersionBadge kind="added" version="1.4.18" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        On Windows Server the background service starts at boot as the service account, and the
        operator helper task starts at boot as your account with S4U and least privilege. Neither
        waits for someone to sign in. 1.4.18 makes both halves of a reboot reliable:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          <strong className="text-foreground">PM2 apps.</strong> The helper runs every PM2 command in
          the operator&apos;s environment with <code className={C}>PM2_HOME</code> set to the
          operator&apos;s own <code className={C}>PM2_HOME</code> (or{" "}
          <code className={C}>&lt;profile&gt;\.pm2</code>) and with the operator&apos;s own{" "}
          <code className={C}>node.exe</code> (next to <code className={C}>pm2.cmd</code>, or the first
          one on the operator&apos;s PATH outside the service runtime folder). On its first start
          after boot, when <code className={C}>pm2RestoreAfterReboot</code> is on (the default), PM2
          is installed, no daemon is running and <code className={C}>dump.pm2</code> exists and is not
          empty, it runs <code className={C}>pm2 resurrect</code>, then{" "}
          <code className={C}>pm2 jlist</code> to compare the online names with the dump names. If none
          or fewer than all apps are online it waits 30 seconds and runs{" "}
          <code className={C}>pm2 resurrect</code> once more, then checks again. It does{" "}
          <strong className="text-foreground">not</strong> run <code className={C}>pm2 save</code> at
          boot, and <code className={C}>pm2 resurrect</code> printing{" "}
          <code className={C}>No processes saved</code> or{" "}
          <code className={C}>DUMP file doesn&apos;t exist</code> is a failure, not a success. While a
          boot restore is incomplete, the helper also skips its automatic save after
          start/stop/restart/reload/delete so the saved list is never shrunk.
        </li>
        <li>
          <strong className="text-foreground">nginx.</strong> In Server mode, &quot;Start nginx with
          the service&quot; (<code className={C}>nginxStartWithService</code>) now works on its own,
          without &quot;nginx is managed by the service&quot; also being on, and the daemon starts
          nginx at boot when a domain needs it. Linux and Windows Personal never start nginx.
        </li>
        <li>
          <strong className="text-foreground">Boot verification.</strong> The result is recorded in
          the <code className={C}>boot-checks</code> key and shown by{" "}
          <code className={C}>ezz service status</code> and the dashboard. A failed PM2 or nginx boot
          check sends one notification to the <code className={C}>nginx_down</code> channels:
          <code className={C}>PM2 apps did not come back after reboot: N of M online (missing: …) — &lt;reason&gt;</code>{" "}
          or <code className={C}>nginx did not start at boot: &lt;error&gt;</code>.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Log lines to look for.</strong> In{" "}
        <code className={C}>&lt;dataDir&gt;/logs/operator-helper.log</code> the helper logs its
        decision and result at boot:
      </p>
      <CodeBlock lang="text" filename="operator-helper.log">{`[operator-helper] pm2: PM2_HOME=C:\\Users\\Administrator\\.pm2, node=C:\\Program Files\\nodejs\\node.exe (pm2-dir)
[operator-helper] boot restore: first start since boot=yes (…), PM2 daemon running=no, dump=C:\\Users\\Administrator\\.pm2\\dump.pm2 (20 apps), setting=on, PM2_HOME=C:\\Users\\Administrator\\.pm2
[operator-helper] boot restore: 20 of 20 apps online
[operator-helper] boot restore: 18 of 20 apps online (after retry)
[operator-helper] boot restore: not online: app-a, app-b
[operator-helper] boot restore: skipped because …`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-4">
        In the service log (or <code className={C}>ezz service logs</code>) nginx logs exactly one
        line at every start:
      </p>
      <CodeBlock lang="text" filename="service log">{`nginx: started at boot
nginx: not started at boot because "Start nginx with the service" is off (Settings -> Service)
nginx: not started at boot because already running (owner <account>)
nginx: not started at boot because nginx.exe not found in <dir>
nginx: not started at boot because no domain needs it
nginx: failed to start at boot: <exact error>`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">
          &quot;Start nginx with the service&quot; defaults on once in Server mode.
        </strong>{" "}
        When the config has no <code className={C}>nginxBootStartDecision</code>, the daemon decides
        once at start and records <code className={C}>&#123; at, version, action, managed, reason &#125;</code>.
        If the setting is already on it is kept. If <code className={C}>nginx.exe</code> exists in{" "}
        <code className={C}>nginxDir</code> and no scheduled task or Windows service starts nginx
        (Startup-folder shortcuts do not count: they run only at sign-in), it turns{" "}
        <code className={C}>nginxStartWithService</code> on — and{" "}
        <code className={C}>nginxManagedByService</code> too when the operator helper is installed —
        and logs:
      </p>
      <CodeBlock lang="text" filename="service log">{`nginx: "Start nginx with the service" was turned on by 1.4.18 so nginx starts at boot without a sign-in (turn it off in Settings -> Service if you start nginx another way).`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Otherwise it is kept off with the reason (not installed, or started by a named task or
        service). Because off was the default before 1.4.18 and indistinguishable from a choice, it
        is decided once; after that, turning it off in Settings → Service is a deliberate choice and
        is never overridden. If nginx is started at boot while{" "}
        <code className={C}>nginxManagedByService</code> is off, the service warns{" "}
        <code className={C}>nginx_service_unmanaged</code>; run{" "}
        <code className={C}>ezz operator install</code>, then{" "}
        <code className={C}>ezz server enable-all</code> (Administrator PowerShell).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Reboot warnings.</strong>{" "}
        <code className={C}>ezz service status</code> prints an{" "}
        <code className={C}>After a reboot without sign-in:</code> block (or{" "}
        <code className={C}>Reboot check: nothing found</code>) with one line and one fix per
        finding. The same warnings appear in <code className={C}>GET /api/service</code>, the
        dashboard Settings → Service card and banner, and Hub{" "}
        <code className={C}>service:state.rebootWarnings</code>:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          <strong className="text-foreground">helper_missing (danger):</strong>{" "}
          <code className={C}>PM2 apps will not come back after a reboot without sign-in: the operator helper is not installed.</code>{" "}
          Fix: <code className={C}>Run ezz operator install in an Administrator PowerShell.</code>
        </li>
        <li>
          <strong className="text-foreground">helper_not_connected (danger):</strong>{" "}
          <code className={C}>PM2 apps will not come back after a reboot without sign-in: the operator helper is not running or the service is not connected.</code>{" "}
          Fix: <code className={C}>Run ezz operator restart in an Administrator PowerShell, then check ezz operator status.</code>
        </li>
        <li>
          <strong className="text-foreground">dump_stale (warning):</strong>{" "}
          <code className={C}>N running PM2 apps are not in dump.pm2 and will not come back after a reboot: …</code>{" "}
          Fix: <code className={C}>Run pm2 save (as the operator) after starting or changing apps.</code>
        </li>
        <li>
          <strong className="text-foreground">pm2_elevated (danger):</strong>{" "}
          <code className={C}>The PM2 daemon was started from an elevated (Administrator) window, so the operator helper cannot reach it.</code>{" "}
          Fix: <code className={C}>In that elevated window run pm2 save and then pm2 kill; then run pm2 resurrect from a normal (not elevated) window. The helper starts PM2 non-elevated itself after a reboot.</code>{" "}
          The same message and fix come back as <code className={C}>code: &quot;pm2_elevated&quot;</code>{" "}
          from a helper PM2 action that gets <code className={C}>connect EPERM \\.\pipe\rpc.sock</code>.
        </li>
        <li>
          <strong className="text-foreground">pm2_runtime_node (warning):</strong>{" "}
          <code className={C}>PM2 apps run on the Easy DevOps service runtime (…); ezz service repair and updates cannot replace it while they run.</code>{" "}
          Fix: <code className={C}>After updating, redeploy them or run pm2 delete &lt;name&gt; and start them again from a normal window, then pm2 save.</code>{" "}
          A daemon or app on the runtime copy also keeps{" "}
          <code className={C}>ezz service repair</code> from setting the runtime folder aside. Move
          the apps off it from your own (non-elevated) PowerShell: run{" "}
          <code className={C}>pm2 save</code>, then <code className={C}>pm2 kill</code>, then{" "}
          <code className={C}>ezz service repair</code> in an Administrator PowerShell, then{" "}
          <code className={C}>pm2 resurrect</code> from a normal window. 1.4.18&apos;s helper starts
          PM2 with your own Node, so it does not come back.
        </li>
        <li>
          <strong className="text-foreground">nginx_not_at_boot (danger):</strong>{" "}
          <code className={C}>nginx will not start after a reboot without sign-in: &quot;Start nginx with the service&quot; is off and no scheduled task or service starts it.</code>{" "}
          Fix: <code className={C}>Turn on Start nginx with the service: ezz server enable-all (Administrator PowerShell) or Settings → Service.</code>
        </li>
        <li>
          <strong className="text-foreground">nginx_startup_folder_only (warning):</strong>{" "}
          <code className={C}>nginx starts only from a Startup-folder shortcut, which runs after someone signs in.</code>{" "}
          Fix: <code className={C}>Turn on Start nginx with the service: ezz server enable-all (Administrator PowerShell) or Settings → Service.</code>
        </li>
        <li>
          <strong className="text-foreground">nginx_service_unmanaged (warning):</strong>{" "}
          <code className={C}>nginx is started by the service at boot, but the dashboard and CLI cannot control a service-owned nginx unless it is managed by the service.</code>{" "}
          Fix: <code className={C}>Run ezz operator install, then ezz server enable-all (Administrator PowerShell).</code>
        </li>
        <li>
          <strong className="text-foreground">boot_check_failed (danger):</strong>{" "}
          the last recorded <code className={C}>boot-checks</code> PM2 or nginx record is{" "}
          <code className={C}>ok: false</code> (for example{" "}
          <code className={C}>PM2 apps did not come back after reboot: 0 of 20 online (missing: …) — &lt;reason&gt;</code>{" "}
          or <code className={C}>nginx did not start at boot: &lt;error&gt;</code>). Fix:{" "}
          <code className={C}>Check ezz operator logs and the service log; fix the cause, then run pm2 resurrect / start nginx.</code>
        </li>
        <li>
          <strong className="text-foreground">wmic_missing (info, any Windows mode):</strong> PM2 is
          installed and <code className={C}>%SystemRoot%\System32\wbem\WMIC.exe</code> is absent. PM2
          shows 0b memory and writes <code className={C}>spawn wmic ENOENT</code> to{" "}
          <code className={C}>pm2.log</code> every 30 s (the log grows without bound). Fix: update
          PM2 to 7.1.1 or later (<code className={C}>npm i -g pm2@latest</code>, then{" "}
          <code className={C}>pm2 update</code>; PM2 7.x uses pidusage 4.x with a PowerShell
          fallback), or add Windows&apos; WMIC feature:{" "}
          <code className={C}>DISM /Online /Add-Capability /CapabilityName:WMIC~~~~</code>. Easy
          DevOps never edits PM2&apos;s files.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Backups of the saved PM2 list.</strong> Every{" "}
        <code className={C}>pm2 save</code> the helper runs first copies{" "}
        <code className={C}>dump.pm2</code> to{" "}
        <code className={C}>dump.pm2.&lt;timestamp&gt;.bak</code> in the same PM2 home and keeps the
        newest 5 of its own timestamped copies; PM2&apos;s own <code className={C}>dump.pm2.bak</code>{" "}
        is never touched. If that copy fails, the save is refused and nothing runs. The helper never
        saves after a resurrect or at boot.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Repair and runtime-folder holders.</strong>{" "}
        <code className={C}>ezz service repair</code> now lists any process whose executable is
        under <code className={C}>&lt;dataDir&gt;\runtime</code> (PID, name, user, short command
        line), waits up to 30 s for the service&apos;s own daemon/helper and stops only those. PM2
        and any other holder are never killed: repair stops before changing anything, starts the
        service again and names each holder with the fix (see{" "}
        <a href="/docs/troubleshooting#repair-runtime-copy-eperm" className="text-primary hover:underline">
          Troubleshooting
        </a>
        ).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        <strong className="text-foreground">Linux and Windows Personal.</strong> Only two things
        changed there: after the daemon&apos;s <code className={C}>resurrected</code> line it now
        verifies the online app count in the background (one retry after 30 s) and records{" "}
        <code className={C}>bootChecks.pm2</code>, and a stale renewal failure on a renewed
        certificate is a note (<code className={C}>last attempt failed on &lt;date&gt;: &lt;reason&gt;</code>)
        instead of <code className={C}>FAILING</code> in <code className={C}>ezz ssl list</code>, the
        dashboard and Hub data. nginx at boot stays Windows Server only.
      </p>

      <h2 id="nginx-owner" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Who owns nginx on Windows Server{" "}
        <VersionBadge kind="added" version="1.4.11" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        On Windows, nginx runs as whoever started it: your account from a Startup-folder shortcut or
        script, <code className={C}>NT AUTHORITY\SYSTEM</code> from a service or scheduled task
        running as SYSTEM, or the Easy DevOps service account{" "}
        <code className={C}>NT SERVICE\EasyDevOps</code>. That matters because nginx is controlled
        through a <strong className="text-foreground">named Windows event/signal object</strong>:
        commands such as <code className={C}>nginx -s reload</code> and{" "}
        <code className={C}>nginx -s stop</code> open that named object and signal the running
        master process. Windows checks access to it. A process from another account that did not
        start nginx gets{" "}
        <code className={C}>OpenEvent(...) failed (5: Access is denied)</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        That is the Access-denied incident: nginx was started from the Startup folder (or as
        SYSTEM), so when the background service tried to reload it during certificate renewal or a
        config change, Windows denied the signal. The reload failed, the new certificate stayed on
        disk, and the service could not make nginx serve it. The same happens the other way round:
        your non-elevated account cannot signal an nginx that was started by the service.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Easy DevOps can detect the owner and every Startup entry without changing anything.{" "}
        <code className={C}>ezz service status</code> and <code className={C}>ezz nginx status</code>{" "}
        print <code className={C}>Nginx owner: ...</code> and one{" "}
        <code className={C}>Nginx startup entry: ...</code> line for each shortcut or script in any
        profile&apos;s Startup folder, scheduled task or service whose action mentions nginx. The
        dashboard shows the same owner banner on Nginx and Settings → Service; the Hub receives it as{" "}
        <code className={C}>nginx:status.owner</code> and{" "}
        <code className={C}>service:state.nginxOwner</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Two Windows Server settings in Settings → Service let the service own nginx.{" "}
        <code className={C}>nginxManagedByService</code> is{" "}
        <strong className="text-foreground">off by default</strong>.{" "}
        <code className={C}>nginxStartWithService</code> is effective on its own since 1.4.18 and is
        turned on once in Server mode when nginx is installed and no scheduled task or service starts
        it (see{" "}
        <a href="#reboot-without-sign-in" className="text-primary hover:underline">
          Sites come back after a reboot without sign-in
        </a>
        ):
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          <strong className="text-foreground">
            <code className={C}>nginxManagedByService</code> - &quot;nginx is managed by the
            service&quot;
          </strong>
          . The service account starts, stops, restarts, reloads and tests nginx. From your
          dashboard, the CLI and the Hub, those actions are sent over the operator helper pipe to
          the service account and executed as the service. If the helper is missing, stopped or
          from another version, you get an exact error and fix; Easy DevOps never falls back to
          signalling nginx from the wrong account. Renewal reloads work because the service owns
          nginx. Linux and Windows Personal are unchanged.
        </li>
        <li>
          <strong className="text-foreground">
            <code className={C}>nginxStartWithService</code> - &quot;Start nginx with the
            service&quot;
          </strong>
          . Effective on its own in Server mode since 1.4.18. When the daemon starts and nginx is
          not running, it starts nginx as the service account, so a reboot brings nginx back with
          no sign-in, and logs one line for every outcome (see{" "}
          <a href="#reboot-without-sign-in" className="text-primary hover:underline">
            reboot logs
          </a>
          ).
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">One-click owner fix.</strong> From the Nginx page or
        Settings → Service, or in an Administrator PowerShell with{" "}
        <code className={C}>ezz nginx owner-fix --confirm</code>, Easy DevOps asks for
        confirmation first because nginx is stopped for a few seconds. It then turns both settings
        on, stops the foreign nginx, starts nginx under the service through the helper pipe (or
        restarts the Easy DevOps service when the channel is unavailable), and verifies the owner.
        If anything fails, nginx is put back running as before (never left stopped), the previous
        settings are restored, and the result says <code className={C}>restored: true</code>.{" "}
        <code className={C}>--yes</code> never confirms this action.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Startup cleanup.</strong>{" "}
        <code className={C}>ezz nginx startup-cleanup --confirm</code> moves detected Startup
        shortcuts and scripts to{" "}
        <code className={C}>&lt;dataDir&gt;/nginx-backups/startup/&lt;YYYY-MM-DD&gt;/</code> by
        copying, verifying and only then removing the original - never deleting. For a scheduled
        task or service it exports the task XML or service configuration to that same folder and
        disables the entry. Anything that fails is restored. Nothing moves without confirmation.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        A renewal still succeeds only when the new certificate is actually served by this
        server&apos;s nginx. If the reload fails with Access denied, the message names the real
        owner and gives the owner-fix command instead of guessing that nginx may not have reloaded.
      </p>

      <h2 id="operator-helper" className="text-xl font-bold mt-10 mb-4 text-foreground">
        The operator helper (opt-in){" "}
        <VersionBadge kind="added" version="1.4.11" />{" "}
        <VersionBadge kind="changed" version="1.4.12" />{" "}
        <VersionBadge kind="changed" version="1.4.13" />{" "}
        <VersionBadge kind="changed" version="1.4.14" />{" "}
        <VersionBadge kind="changed" version="1.4.15" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Your PM2 belongs to <em>your</em> account. The service runs as{" "}
        <code className={C}>NT SERVICE\EasyDevOps</code> and cannot see or control it directly. The
        operator helper is an optional Windows Server piece that gives the service a locked-down
        way to ask your account to run PM2, npm and git commands - and lets your dashboard, the CLI
        and the Hub control nginx through the service. It is{" "}
        <strong className="text-foreground">opt-in</strong> and{" "}
        <strong className="text-foreground">never installed by install, repair, recover or update</strong>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">The helper accepts the account the service really runs as.</strong>{" "}
        The WinSW definition names <code className={C}>NT SERVICE\EasyDevOps</code>, but Windows may run the
        service as another account — on some servers it is LocalSystem,{" "}
        <code className={C}>NT AUTHORITY\SYSTEM</code>. Since 1.4.13 the helper reads the live service identity
        (its own token inside the service, <code className={C}>Win32_Service StartName</code> or{" "}
        <code className={C}>sc qc</code> outside it) and the pipe host accepts that account&apos;s SID in
        addition to <code className={C}>NT SERVICE\EasyDevOps</code> — always by SID, never by name. It
        re-reads the identity when it changes (for example after reinstalling the service), on{" "}
        <code className={C}>ezz operator restart</code> and on <code className={C}>ezz service repair</code>.
        The HMAC handshake is unchanged and still proves the service; nothing else is accepted. 1.4.13 does
        not change which account the service runs as.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">The service is identified without impersonation (1.4.15).</strong>{" "}
        The pipe host runs as the operator without elevation, so it cannot impersonate a SYSTEM client.
        The existing SID check still runs first (and the operator role keeps its identity check); when it
        does not identify the client, the host reads the client process id with{" "}
        <code className={C}>GetNamedPipeClientProcessId</code> (a PowerShell 5.1{" "}
        <code className={C}>Add-Type</code> P/Invoke, no new dependency) and accepts it as the service only
        when that PID is one of the live daemon <code className={C}>node.exe</code> processes passed in{" "}
        <code className={C}>-ServiceDaemonPids</code>. The helper resolves those PIDs from{" "}
        <code className={C}>Win32_Service EasyDevOps.ProcessId</code> and its child{" "}
        <code className={C}>node.exe</code> at start, on its periodic identity check and when the
        authenticated service connection closes, and restarts the pipe host when they change;{" "}
        <code className={C}>status.json</code> records <code className={C}>serviceDaemonPids</code>. The HMAC
        handshake is still required before any service message is accepted. If the identity cannot be read
        and the PID cannot be read (or no daemon PID list is available), the host accepts the connection as
        the service on the HMAC handshake alone and logs one line per host start saying so; that is safe
        because the key is readable only by SYSTEM, Administrators, the service account and the operator,
        so any client with the key already has at least the operator&apos;s rights. A readable PID that is
        not the live daemon or a valid third account is refused and logged with the client PID, identity and
        expected daemon PIDs. <VersionBadge kind="changed" version="1.4.15" />
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Without it, everything from the previous releases keeps working: the service reports the
        PM2 account and refuses Hub process actions and deploys with the reason and the fix{" "}
        <code className={C}>ezz operator install</code>, and status prints{" "}
        <code className={C}>
          Operator helper: not installed (optional) - install with ezz operator install from an
          Administrator PowerShell
        </code>
        . A helper failure never breaks the service, domains, SSL or dashboards.
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`ezz operator install          # install and start (Windows Server only)
ezz operator install --dry-run # validate and print task XML; registers nothing
ezz operator status
ezz operator logs             # last 50 lines (--lines N)
ezz operator start
ezz operator stop
ezz operator restart
ezz operator uninstall        # removes the task and helper files only

# status, logs and --dry-run need no elevation; install, start, stop,
# restart and uninstall need an Administrator PowerShell. All accept --json.`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Install creates the private key and its verified ACL, copies the pipe host script, registers
        the scheduled task <code className={C}>EasyDevOps-OperatorHelper</code> and waits for its
        first ready status. The task runs as the recorded operator account with{" "}
        <strong className="text-foreground">S4U</strong> (no password stored or asked for) and{" "}
        <strong className="text-foreground">LeastPrivilege</strong> (not HighestAvailable), starts
        at boot with one boot trigger, can also be started on demand, has no execution time limit
        and restarts on failure. It runs the pinned runtime copy of Easy DevOps with the hidden{" "}
        <code className={C}>_operator-helper</code> entry point.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The scheduled task XML is written as <strong className="text-foreground">UTF-16 LE with a
        BOM</strong> — <code className={C}>&lt;?xml version=&quot;1.0&quot; encoding=&quot;UTF-16&quot;?&gt;</code>{" "}
        and <code className={C}>&lt;Task version=&quot;1.3&quot; ...&gt;</code> — which is the encoding{" "}
        <code className={C}>schtasks.exe /Create /XML</code> reads. It is validated against the Task
        Scheduler schema before registration (the deployment tests validate the generated XML against the
        official Task Scheduler schema). <code className={C}>ezz operator install --dry-run</code> validates
        and prints the task definition, account and launch target; it registers nothing and needs no
        elevation (Windows Server only). If registration fails, the exact{" "}
        <code className={C}>schtasks</code> output is printed, the generated XML is kept at{" "}
        <code className={C}>C:\ProgramData\easy-devops\logs\operator-task-failed.xml</code> (no secrets —
        only the task definition; <code className={C}>--json</code> returns{" "}
        <code className={C}>failedXmlPath</code> and <code className={C}>output</code>), and nothing is
        left half-installed: no key, no copied pipe-host script, no task and no recorded install, and
        status stays &quot;not installed&quot;. A pre-existing helper&apos;s key, script and task are left
        untouched. The dashboard&apos;s Settings → Service shows the helper state, the exact install command
        and a copy button; the API is{" "}
        <code className={C}>GET /api/service</code> (<code className={C}>operatorHelper</code>),{" "}
        <code className={C}>POST /api/service/operator-helper/:action</code> and{" "}
        <code className={C}>GET /api/service/operator-helper/logs</code>, and an action that needs
        elevation answers <code className={C}>403 elevation_required</code> with{" "}
        <code className={C}>ezz operator &lt;action&gt;</code> and{" "}
        <code className={C}>Administrator PowerShell</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Existing helper installs keep working. Once installed, <code className={C}>ezz service repair</code>,{" "}
        <code className={C}>ezz service recover</code> and the post-update step refresh the copied
        pipe host script, the recorded version and the task XML/command when changed (writing the task XML
        as UTF-16 LE with BOM), then restart the task and wait for the new version. A refresh failure is
        only a warning ("Operator helper could not be refreshed: …; run ezz operator install from an
        Administrator PowerShell") and never fails the service operation.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">What it can run.</strong> Only a fixed allow-list, with
        each argument passed separately and never through a shell:{" "}
        <code className={C}>pm2</code> (list/status, save, resurrect, flush, start, start with a
        config file, stop/restart/reload/delete a named app, reload with{" "}
        <code className={C}>--update-env</code>, logs, version), <code className={C}>npm</code>{" "}
        (version, view version, install pm2 globally, and deploy steps such as ci, install, run,
        rebuild with safe flags), and <code className={C}>git</code> (version, ls-remote and the
        deploy commands the engine uses, with the deploy-key environment). A deploy step command in{" "}
        <code className={C}>ez.json</code> goes through the helper when it is a simple{" "}
        <code className={C}>npm</code> or <code className={C}>git</code> command, or when it runs a
        script file inside the release folder directly:{" "}
        <code className={C}>powershell -NoProfile [-NonInteractive] -ExecutionPolicy Bypass -File
        &lt;relative .ps1&gt; [args]</code> or <code className={C}>cmd /c &lt;relative .bat or .cmd&gt;</code>.
        The path must stay inside the release folder (resolved, no <code className={C}>..</code>, no
        absolute path or other drive); shell operators (<code className={C}>&amp;&amp; | ; &gt; &lt; $(
        backtick</code>) are refused, and a refused step names the step and the exact command and
        suggests wrapping it in an npm script or a script file. <VersionBadge kind="changed" version="1.4.16" />
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Deploy steps behave like a normal terminal (1.4.16).</strong>{" "}
        Each step runs in the release folder in a real hidden console that its children inherit (npm
        scripts, PowerShell, cmd, native programs such as node, robocopy and pnpm, and Node child
        processes), with stdin from NUL, stdout/stderr captured, the operator&apos;s full environment
        (Machine + user environment, profile folders, PATH, SystemRoot, ComSpec, PATHEXT, TEMP,
        USERPROFILE, APPDATA and LOCALAPPDATA) and the app&apos;s Environment-tab values plus{" "}
        <code className={C}>PORT</code>, <code className={C}>EZ_APP</code>, <code className={C}>EZ_RELEASE</code>{" "}
        and <code className={C}>EZ_SHARED_DIR</code>. Environment values travel over the helper channel
        and in the child&apos;s environment block, never in argv or logs. A failed step shows its command,
        exit code and last output lines readably; the full output stays in the deploy log, and a build
        step logs available memory at its start. Non-step pm2, npm and git commands still run in a
        neutral working directory (your home directory, or the temp directory), never the package,
        runtime or release folder. <VersionBadge kind="changed" version="1.4.16" />
      </p>
      <h3 id="hub-actions-helper" className="text-base font-bold mt-8 mb-3 text-foreground">
        Hub actions on apps deployed through the helper{" "}
        <VersionBadge kind="added" version="1.4.17" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-4">
        A deployed app runs in the operator&apos;s PM2 — the PM2 the operator helper serves. Every action on it
        (restart, stop, start, reload, delete, logs, a redeploy&apos;s start step, a rollback&apos;s restart,{" "}
        <code className={C}>hub:manageProcess</code>,{" "}
        <code className={C}>hub:manageDeploy start|stop|restart</code>, and the local dashboard&apos;s Processes
        and Deployments pages) is routed by the app&apos;s recorded owner: an app owned by the recorded operator
        runs through the connected helper; an app owned by the live service identity runs directly; anything
        else is refused with the real owner, the recorded operator, the live service identity and the helper
        state. The check compares against the live service identity, never a fixed account name — so a service
        running as <code className={C}>NT AUTHORITY\SYSTEM</code> no longer refuses an app in the
        operator&apos;s PM2.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        When the owner is the recorded operator and the helper is stopped or the service is not connected, the
        refusal says so and gives <code className={C}>ezz operator restart</code> in an Administrator
        PowerShell. It never tells you to sign in as that user when the helper can do it. A refusal for a third
        OS user is real: control it as that owner or run its PM2 under the operator account.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Failed releases keep their logs.</strong> When a deployment fails,
        the project&apos;s own <code className={C}>*.log</code> files under the release (for example{" "}
        <code className={C}>.kan-runtime\logs\build.log</code>) are copied into the app&apos;s deploy history
        before the release folder is removed: the newest bytes only, size-capped, secrets redacted, last three
        failed runs per app. They are listed on the deployment in the dashboard and the Hub; the Hub reads them
        through <code className={C}>hub:manageDeploy</code>{" "}
        <code className={C}>{`{ action: 'runFailedLog' }`}</code> with <code className={C}>deploy.logs</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Turbopack and large builds.</strong> A step keeps a bounded tail
        (4 MiB per stream) of its output and the helper accepts the engine&apos;s 20-minute step timeout, so a
        noisy or long <code className={C}>next build --turbo</code> is not cut off. <code className={C}>@svgr/webpack</code>{" "}
        needs a Turbopack rule, not only the Next <code className={C}>webpack()</code> configuration:
        in Next 15 use <code className={C}>experimental.turbo.rules</code> and in Next 16{" "}
        <code className={C}>turbopack.rules</code>, with{" "}
        <code className={C}>{`'*.svg': { loaders: ['@svgr/webpack'], as: '*.js' }`}</code>. Turbopack ignores the{" "}
        <code className={C}>webpack()</code> function; without the rule an <code className={C}>.svg</code>{" "}
        import fails at prerender (<code className={C}>Element type is invalid … got: object</code>), and that
        error is now kept in the deployment&apos;s history.
      </p>

      <h3 id="deploy-steps-helper" className="text-base font-bold mt-8 mb-3 text-foreground">
        Example: a project whose npm scripts call PowerShell{" "}
        <VersionBadge kind="added" version="1.4.16" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Existing npm scripts and script files work unchanged — the helper runs them through npm with
        the release as the working folder, so a script that calls <code className={C}>Write-Host</code>,{" "}
        <code className={C}>node -v</code>, <code className={C}>pnpm</code>, <code className={C}>robocopy</code>{" "}
        or a <code className={C}>cmd /c</code> command behaves as it does in your terminal. A PowerShell
        script can also be a step on its own:
      </p>
      <CodeBlock lang="json" filename="package.json">{`{
  "scripts": {
    "cst:install": "powershell -NoProfile -ExecutionPolicy Bypass -File scripts/install.ps1",
    "cst:build": "powershell -NoProfile -ExecutionPolicy Bypass -File scripts/build.ps1"
  }
}`}</CodeBlock>
      <CodeBlock lang="json" filename="ez.json">{`{
  "steps": [
    { "run": "npm run cst:install", "kind": "install" },
    { "run": "npm run cst:build", "kind": "build" },
    { "run": "powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify.ps1", "kind": "custom" }
  ],
  "start": "npm run start",
  "port": 3000
}`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-10">
        A command that is not one of these forms — for example a chain with{" "}
        <code className={C}>&amp;&amp;</code> or a script outside the release folder — is refused before
        any step runs, with the step name, the exact command and the two ways to make it run: wrap it
        in an npm script, or move it into a script file inside the release folder.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        When the helper is reachable, authenticated, version-matched and its service channel is
        fresh, Hub process actions, app-scoped deploy process control and Hub deploys work on
        Windows Server through it. The helper also runs <code className={C}>pm2 save</code> after
        every mutating pm2 command it performs (with a timestamped backup first). When "Restore PM2
        apps after a server reboot" is on (the default), its first start after an OS boot runs{" "}
        <code className={C}>pm2 resurrect</code> in the operator&apos;s PM2 home and verifies the
        online apps with <code className={C}>pm2 jlist</code> (one retry after 30 s), if PM2 is
        installed, its daemon is not running and a non-empty saved dump exists; it never runs{" "}
        <code className={C}>pm2 save</code> at boot. Later restarts never restore. The helper
        reports its status every 10 seconds to{" "}
        <code className={C}>&lt;dataDir&gt;/operator-helper/status.json</code> and logs to{" "}
        <code className={C}>&lt;dataDir&gt;/logs/operator-helper.log</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Status, stop and the runtime copy (1.4.13).</strong>{" "}
        <code className={C}>ezz operator status</code> prints{" "}
        <code className={C}>Operator helper: running, service connected (v1.4.15)</code> or{" "}
        <code className={C}>Operator helper: running, service not connected: &lt;reason&gt;</code>; refused
        pipe clients (identity seen and reason) and every handshake failure are written to the helper log, and
        the service logs each connect attempt and its result.{" "}
        <code className={C}>ezz operator stop</code> ends the scheduled task, stops the helper&apos;s{" "}
        <code className={C}>node.exe</code> and its PowerShell pipe host, verifies both are gone and prints
        the real final state. <code className={C}>ezz service uninstall</code>,{" "}
        <code className={C}>ezz service repair</code> (and <code className={C}>recover</code>),{" "}
        <code className={C}>ezz service install</code>, <code className={C}>ezz update</code> and{" "}
        <code className={C}>ezz runtime update</code> stop a running helper before touching{" "}
        <code className={C}>runtime\node.exe</code> and start it again afterwards when it was running;
        uninstall leaves it stopped and says so. Since 1.4.14, if the helper process list cannot be read,
        the stop falls back to <code className={C}>schtasks /End</code> and the PIDs recorded in{" "}
        <code className={C}>status.json</code> (node and pipe host), then verifies{" "}
        <code className={C}>runtime\node.exe</code> can be replaced; a listing failure is only a
        logged warning and repair continues. Only a still-locked <code className={C}>runtime\node.exe</code>{" "}
        fails, naming the holder and the fix. When the helper does not become ready again, the warning
        reports the real reason from <code className={C}>status.json</code> and the helper log. Since 1.4.15
        the helper script carries a version stamp; a missing or different stamp is refused with{" "}
        <code className={C}>pipe_host_version_mismatch</code> and the fix{" "}
        <code className={C}>ezz service repair</code>. Repair and install refresh the copied script and task
        XML before starting the helper again, so repair stops the helper once and starts it once and verifies
        it is running at the end. PM2 and deploy refusals name the live account and, when the helper is
        installed, say it is installed but not running with <code className={C}>ezz operator start</code> /{" "}
        <code className={C}>ezz operator restart</code> instead of asking to install it.{" "}
        <VersionBadge kind="changed" version="1.4.15" />
        <br />
        <code className={C}>ezz service status</code> prints{" "}
        <code className={C}>Service account: &lt;live account&gt;</code> and, when it differs from the WinSW
        XML, <code className={C}>configured as &lt;xml account&gt;, running as &lt;live account&gt;</code>{" "}
        (information only — nothing is changed).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        <code className={C}>ezz operator uninstall</code> stops the helper processes, ends and deletes the
        task and removes <code className={C}>&lt;dataDir&gt;/operator-helper/</code> (key, script, status).
        It never touches PM2 apps, nginx or certificates.
      </p>

      <h2 id="pipe-host" className="text-xl font-bold mt-10 mb-4 text-foreground">
        The PowerShell pipe host and its checks{" "}
        <VersionBadge kind="added" version="1.4.11" />{" "}
        <VersionBadge kind="changed" version="1.4.13" />{" "}
        <VersionBadge kind="changed" version="1.4.15" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Node cannot create a named pipe with the security Windows requires without a native module,
        so the helper starts a small Windows PowerShell 5.1 pipe server,{" "}
        <code className={C}>pipe-host.ps1</code>, copied to{" "}
        <code className={C}>&lt;dataDir&gt;/operator-helper/pipe-host.ps1</code>. It is the security
        boundary:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          <strong className="text-foreground">Private pipe with an explicit DACL.</strong> It creates{" "}
          <code className={C}>\\.\pipe\easy-devops-operator-helper</code> with an explicit pipe
          security descriptor: <code className={C}>SYSTEM</code> full control,{" "}
          <code className={C}>Administrators</code> full control, the live service account SID
          read/write (the SIDs are passed at start with <code className={C}>-ServiceSids</code>, and
          include <code className={C}>NT SERVICE\EasyDevOps</code>) and the recorded operator SID
          read/write. No <code className={C}>Users</code>, no <code className={C}>Everyone</code>.
          It reads the DACL back and exits non-zero if it does not match. The first instance is
          created with the anti-squatting flag, so another process cannot take the pipe name while
          the helper runs.
        </li>
        <li>
          <strong className="text-foreground">Client identity comes from Windows, with a PID fallback.</strong>{" "}
          For every connection the PowerShell host first reads the client&apos;s impersonation name and
          translates it to a SID. A client whose SID is one of the accepted service SIDs (the live service
          account and <code className={C}>NT SERVICE\EasyDevOps</code>) is tagged as a <em>service</em>{" "}
          channel; the recorded operator SID is tagged as an <em>operator</em> channel. If impersonation
          does not identify the client (a SYSTEM client from the non-elevated helper), the host reads the
          client PID with <code className={C}>GetNamedPipeClientProcessId</code> and tags it as{" "}
          <em>service</em> only when that PID is in the live daemon PID set passed with{" "}
          <code className={C}>-ServiceDaemonPids</code>. The Node helper still requires the HMAC handshake.
          A readable PID that is not the live daemon, or a valid third account, is closed and logged with
          the identity seen, PID, accepted SIDs, expected daemon PIDs and the reason; a missing/unreadable
          identity and PID falls back to HMAC alone with one log line per host start. The tag comes from the
          PowerShell host, never from a message the client sends. <VersionBadge kind="changed" version="1.4.15" />
        </li>
        <li>
          <strong className="text-foreground">It never interprets a message.</strong> It relays
          newline-delimited JSON between pipe connections and the Node helper over stdio, framing
          each line with its connection id. The Node side is the only code that parses commands.
        </li>
        <li>
          <strong className="text-foreground">HMAC challenge and version handshake.</strong> On
          connect the helper sends a hello with its version, protocol and a random nonce. The
          service checks the protocol and its own package version; a mismatch closes the channel
          and reports <code className={C}>version_mismatch</code> with the fix{" "}
          <code className={C}>ezz service repair</code> (Administrator PowerShell). Both sides then
          prove the shared key with HMAC-SHA256 challenges: the service sends{" "}
          <code className={C}>client|nonceH|nonceS|version</code>, the helper answers{" "}
          <code className={C}>helper|nonceS|nonceH|version</code>. A bad proof closes the channel.
        </li>
        <li>
          <strong className="text-foreground">Key file locked down.</strong> The key is 32 random
          bytes (hex) in <code className={C}>&lt;dataDir&gt;/operator-helper/helper.key</code>. Its
          ACL is set with <code className={C}>icacls</code> (inheritance removed; SYSTEM and
          Administrators full, the live service SID, <code className={C}>NT SERVICE\EasyDevOps</code>{" "}
          and the operator SID read) and read back; on failure nothing is registered. The key is
          never logged and never passed in argv - the pipe host receives its path only.
        </li>
        <li>
          <strong className="text-foreground">Operator sessions can ask for five nginx commands
          only.</strong> Through an authenticated operator connection the pipe accepts only{" "}
          <code className={C}>nginx-start</code>, <code className={C}>nginx-stop</code>,{" "}
          <code className={C}>nginx-reload</code>, <code className={C}>nginx-restart</code> and{" "}
          <code className={C}>nginx-test</code>, forwarded to the service connection. The service
          accepts them only while <code className={C}>nginxManagedByService</code> is on (re-read on
          every request) and executes them as the service account. If no service is connected the
          answer is <code className={C}>service_unreachable</code> with the start instructions.
        </li>
      </ul>

      <h2 id="enable-all" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Turn on every optional feature at once{" "}
        <VersionBadge kind="added" version="1.4.12" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Windows Server has five optional features that work together.{" "}
        <code className={C}>ezz server status</code> (with <code className={C}>--json</code> for scripts)
        prints each one on or off and whether all are on:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          <strong className="text-foreground">Operator helper</strong> — installed, running and the expected
          version. It lets the service ask your account to run allow-listed PM2, npm and git commands, so the
          Hub can control processes and deploys and service-owned nginx can reach the service.
        </li>
        <li>
          <strong className="text-foreground">
            <code className={C}>nginxManagedByService</code> — &quot;nginx is managed by the service&quot;
          </strong>
          . The service account starts, stops, restarts, reloads and tests nginx through the helper pipe, so
          nginx is never signalled from the wrong account.
        </li>
        <li>
          <strong className="text-foreground">
            <code className={C}>nginxStartWithService</code> — &quot;Start nginx with the service&quot;
          </strong>
          . When the daemon starts and nginx is not running, it starts nginx as the service account; it
          applies only while &quot;nginx is managed by the service&quot; is on.
        </li>
        <li>
          <strong className="text-foreground">nginx owner</strong> — nginx is running and owned by{" "}
          <code className={C}>NT SERVICE\EasyDevOps</code>. When nginx runs under another account, the owner
          fix stops it for a few seconds, starts it under the service and verifies the new owner.
        </li>
        <li>
          <strong className="text-foreground">nginx Startup entries</strong> — no nginx Startup shortcut,
          script, scheduled task or service is found. Cleanup moves shortcuts and scripts to{" "}
          <code className={C}>&lt;dataDir&gt;/nginx-backups/startup/&lt;YYYY-MM-DD&gt;/</code> (copy, verify,
          remove — never delete) and exports and disables tasks and services.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <code className={C}>ezz server enable-all</code> shows a summary of what it will do — including
        &quot;sites down a few seconds&quot; for the owner fix — and asks for confirmation. In a script use{" "}
        <code className={C}>--confirm</code>; <code className={C}>--yes</code> never confirms this action. It
        needs an Administrator PowerShell and runs four independent steps, printing{" "}
        <code className={C}>ok</code>, <code className={C}>skipped</code> or <code className={C}>failed</code>{" "}
        and a <code className={C}>fix</code> for each: install and start the operator helper; turn on both
        nginx settings; apply the owner fix when nginx runs under another account; and move nginx Startup
        shortcuts/scripts to the backup folder (tasks and services are exported and disabled). Steps that are
        already on or have nothing to change are skipped. A failed step never undoes or blocks the others and
        never breaks the service. <code className={C}>--json</code> prints the same per-step result.
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`ezz server status [--json]        # each of the five features on/off, and whether all are on
ezz server enable-all            # summary + confirmation, then the four independent steps
ezz server enable-all --confirm  # in a script; --yes never confirms this action
ezz server enable-all --json --confirm

# undo: restore the 1.4.11 state (summary + confirmation first)
ezz server enable-all --undo --confirm`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The same actions live in the dashboard at Settings → General → Background service card →{" "}
        <strong className="text-foreground">Windows Server features</strong>: it shows each feature&apos;s
        state and has <strong className="text-foreground">Enable all Windows Server features</strong> and{" "}
        <strong className="text-foreground">Undo all</strong>, with the same summary in a confirmation dialog
        and the same per-step results and fixes. The dashboard does not elevate itself; when not elevated it
        shows the exact command <code className={C}>ezz server enable-all --confirm</code> or{" "}
        <code className={C}>ezz server enable-all --undo --confirm</code> for an Administrator PowerShell.
        The API (contract 2.21.0) is <code className={C}>GET /api/server/features</code>,{" "}
        <code className={C}>POST /api/server/features/enable-all</code> and{" "}
        <code className={C}>POST /api/server/features/undo</code>; the action log ids are{" "}
        <code className={C}>server.enable-all</code> and <code className={C}>server.undo</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        A paired Hub receives the feature state as <code className={C}>service:state.serverFeatures</code>{" "}
        (each feature&apos;s state plus the <code className={C}>enableAll</code> and{" "}
        <code className={C}>undo</code> capabilities) and can run the same action through{" "}
        <code className={C}>hub:serverFeatures</code> under the grantable{" "}
        <code className={C}>system.serverFeatures</code> permission in the System group. On Linux and
        Windows Personal every server entry point says the features are not needed and changes nothing.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">
          Undo: <code className={C}>ezz server enable-all --undo --confirm</code>
        </strong>{" "}
        shows its own summary, asks for confirmation, and restores the 1.4.11 state: it restores the entries
        recorded in <code className={C}>&lt;dataDir&gt;/nginx-backups/startup/restore-manifest.json</code>{" "}
        (shortcut and script bytes verified back to their Startup folders, tasks re-created from exported
        XML, services restored to their previous start type), hands nginx back to your account when it is
        service-owned (sites down a few seconds), turns both nginx settings off, and uninstalls the operator
        helper. Each step is independent and skipped when there is nothing to undo. It never touches PM2
        apps, nginx config or certificates.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Or turn features on one at a time.</strong>{" "}
        <code className={C}>ezz operator install</code> (and <code className={C}>status</code> /{" "}
        <code className={C}>uninstall</code>) manages the helper; the two switches in Settings → Service (or{" "}
        <code className={C}>ezz nginx owner-fix --confirm</code>) move nginx to the service; and{" "}
        <code className={C}>ezz nginx startup-cleanup --confirm</code> moves the Startup entries.
      </p>
      <div className="mb-10 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">note</div>
        <p className="text-muted leading-relaxed">
          The owner fix stops nginx for a few seconds, and undo hands it back with a brief stop too. Both
          ask for confirmation first; <code className={C}>--yes</code> never confirms{" "}
          <code className={C}>server enable-all</code> (with or without <code className={C}>--undo</code>).
        </p>
      </div>

      <h2 id="what-works" className="text-xl font-bold mt-10 mb-4 text-foreground">
        What works on Windows Server
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Nothing is silently missing. Easy DevOps tells you what it cannot do instead of creating a
        second PM2 or failing halfway:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Action</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">On Windows Server</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What to do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Local dashboard and CLI</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Work with your own PM2, because you run them as the account that owns PM2.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Open the dashboard as that user, or run <code className={C}>pm2 list</code> / <code className={C}>ezz processes list</code> in your own terminal.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Sites, SSL, nginx, deploys from the local dashboard</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Work as the operator account, because the service and your account share the database and folders; nginx reloads need service-owned nginx when nginx runs as another account.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Run <code className={C}>ezz service repair</code> once if status asks for folder access, and see the nginx owner section above.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Hub process actions and deploy process control{" "}<VersionBadge kind="added" version="1.4.11" /></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Work when the operator helper is installed, running, authenticated and version-matched. Otherwise refused with <code className={C}>service_account</code> before any <code className={C}>pm2</code> runs, and the fix names <code className={C}>ezz operator install</code>.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Install the helper from an Administrator PowerShell (<code className={C}>ezz operator install</code>), or manage the apps on the server as that account.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Hub deploys{" "}<VersionBadge kind="added" version="1.4.11" /></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Work through the helper when it is usable; otherwise refused before the deploy lock, run record or release folder is created, leaving nothing behind.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Install the helper, or deploy from the local dashboard as the account that owns PM2 / run <code className={C}>ezz deploy run &lt;app&gt;</code> in your terminal.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Hub nginx, SSL and config actions</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Work through the service account. With service-managed nginx on, the service also controls nginx.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Nothing, unless nginx is owned by another account — then run the owner fix.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Restore PM2 apps after reboot{" "}<VersionBadge kind="added" version="1.4.10" />{" "}<VersionBadge kind="changed" version="1.4.11" />{" "}<VersionBadge kind="changed" version="1.4.18" /></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Applies through the installed helper on its first start after an OS boot: <code className={C}>pm2 resurrect</code> in the operator&apos;s PM2 home, then <code className={C}>pm2 jlist</code> verifies that all saved apps are online (one retry after 30 s); no <code className={C}>pm2 save</code> at boot. Without the helper it still waits for you to sign in.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Install the helper and keep Settings → General → "Restore PM2 apps after a server reboot" on (default). Run <code className={C}>pm2 save</code> after changing your app list; see <a href="#reboot-without-sign-in" className="text-primary hover:underline">Sites come back after a reboot without sign-in</a>.</td>
          </tr>
        </tbody>
      </table>
      <p className="text-sm text-muted leading-relaxed mb-10">
        On Linux and in Windows Personal mode the daemon and the operator are the same account, so
        there is no helper to install. PM2, deploys and Hub process actions work through the Hub
        there directly.
      </p>

      <h2 id="elevation" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Which actions need an elevated Administrator{" "}
        <VersionBadge kind="added" version="1.4.10" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Everyday CLI use, the local dashboard, reading status and logs, and writing nginx or SSL
        files need no elevation (once folder access is applied). These Windows Server actions need
        an <strong className="text-foreground">Administrator PowerShell</strong>:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Action</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Elevation on Windows Server</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium align-top">Service install, repair, recover, uninstall</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell — one UAC consent, no password. The installer raises it for the service step.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>ezz operator install|start|stop|restart|uninstall</code></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell. <code className={C}>ezz operator status</code>, <code className={C}>ezz operator logs</code> and <code className={C}>ezz operator install --dry-run</code> need no elevation.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>ezz server enable-all [--undo]</code></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell; <code className={C}>--confirm</code> in a script and <code className={C}>--yes</code> never confirms it. <code className={C}>ezz server status</code> needs no elevation.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>ezz nginx owner-fix</code>, <code className={C}>ezz nginx startup-cleanup</code></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell. Both ask for confirmation first (<code className={C}>--confirm</code> in a script; <code className={C}>--yes</code> never confirms them).</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>ezz update</code>, Settings → Update, <code className={C}>ezz runtime update</code></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Administrator PowerShell. The dashboard does not start an update from a non-elevated Server-mode session; it shows the command.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>ezz service start|stop|restart</code></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No — the installing account is granted start, stop and query on the service.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium align-top"><code className={C}>ezz service status</code>, <code className={C}>ezz service logs</code>, everyday CLI and dashboard</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No — your account has Modify on the data directory from install or repair.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium align-top">Writing nginx configs and certificates</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">No, once folder access is applied: install, repair and update grant your account access to the nginx and SSL folders and make new keys readable by your account.</td>
          </tr>
        </tbody>
      </table>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The elevated window still clears inherited environment variables so they cannot affect an elevated
        Node process, but it now loads the full normal Windows Machine environment and resolves standard
        folders with <code className={C}>[Environment]::GetFolderPath</code> and guarded fallbacks.{" "}
        <VersionBadge kind="changed" version="1.4.12" />{" "}
        It skips
        any path that cannot be resolved and builds <code className={C}>PSModulePath</code> only from
        resolved folders, so it never fails on a missing folder variable and the old{" "}
        <code className={C}>
          Join-Path : Cannot bind argument to parameter &apos;Path&apos; because it is null.
        </code>{" "}
        error at the <code className={C}>PSModulePath</code> line is gone. The same prologue runs in the
        elevated service-install body, and the nginx download/extract commands no longer use an unchecked{" "}
        <code className={C}>$env:TEMP</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        From a normal PowerShell a terminal command offers{" "}
        <code className={C}>Relaunch as administrator?</code> (one UAC prompt, no password); in a
        script or CI it prints the exact command and exits. The full rules and the relaunch prompt
        are on the{" "}
        <a href="/docs/service#administrator-rights" className="text-primary hover:underline">
          Background Service
        </a>{" "}
        page.
      </p>

      <h2 id="startup-folder" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Remove nginx from the Windows Startup folder{" "}
        <VersionBadge kind="added" version="1.4.11" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        A shortcut or script in a Windows Startup folder is how nginx often ends up owned by your
        account or started at sign-in. It competes with the Easy DevOps service for port 80/443 and
        produces the Access-denied reload problem. Easy DevOps never deletes these files. It
        detects them (see the owner section) and moves or disables them on request:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`# see the owner and every Startup entry, task or service that mentions nginx
ezz nginx status
ezz service status

# move Startup shortcuts/scripts to <dataDir>/nginx-backups/startup/<date>/,
# export task XML / service config and disable those entries (confirm first)
ezz nginx startup-cleanup --confirm

# move nginx under the Easy DevOps service (stops nginx briefly; confirm first)
ezz nginx owner-fix --confirm

# or turn the settings on in the dashboard: Settings -> Service
#   "nginx is managed by the service"
#   "Start nginx with the service" (only with the first)`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-10">
        After cleanup, use the service to start nginx at boot (<code className={C}>nginxStartWithService</code>)
        or an nginx installation that runs as a service managed by Easy DevOps. Do not keep a
        Startup-folder nginx alongside the service-managed one.
      </p>

      <h2 id="saved-changes" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Saved changes not applied yet{" "}
        <VersionBadge kind="added" version="1.4.11" />
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Every nginx config write is backed up, written, tested with{" "}
        <code className={C}>nginx -t</code> and reloaded. If the test passes but nginx does not take
        the change - because the reload failed (for example Access denied because nginx belongs to
        another account), the service could not be reached, or nginx is stopped - the tested file
        stays on disk and the change is marked pending in{" "}
        <code className={C}>&lt;dataDir&gt;/nginx-pending-apply.json</code>.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          The dashboard shows a <strong className="text-foreground">Saved changes not applied
          yet</strong> banner with a <strong className="text-foreground">Reload</strong> button on
          Overview, Nginx, Domains and SSL.
        </li>
        <li>
          <code className={C}>ezz service status</code> and <code className={C}>ezz nginx status</code>{" "}
          print <code className={C}>Saved changes not applied yet - nginx has not reloaded them
          (&lt;reason&gt;). Run: ezz nginx reload</code> with the first line of the reload error. The
          Hub receives it as <code className={C}>service:state.pendingNginxApply</code>.
        </li>
        <li>
          The marker records the reason (<code className={C}>reload_failed</code>,{" "}
          <code className={C}>nginx_stopped</code> or <code className={C}>service_unreachable</code>),
          the detail, the files and the time. Any successful reload clears it.
        </li>
        <li>
          If <code className={C}>nginx -t</code> itself fails, the previous bytes are restored and
          nothing is left pending. See{" "}
          <a href="/docs/troubleshooting#pending-nginx-apply" className="text-primary hover:underline">
            Troubleshooting
          </a>{" "}
          for the fix.
        </li>
      </ul>

      <h2 id="whats-new" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Folder access and upgrade notes
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Install, repair, recover and the post-update step add one inherited Modify grant for your
        account on the live <code className={C}>nginxDir</code> and <code className={C}>sslDir</code>{" "}
        from Settings.{" "}
        <VersionBadge kind="added" version="1.4.10" />{" "}
        The previous permissions are saved first and restored if the grant or its
        read-back fails. Nothing is granted to Users or Everyone, and SYSTEM and Administrators keep
        Full Control. Certificate private keys keep their explicit, non-inherited list (SYSTEM,
        Administrators, the service account) and add your account, so keys renewed by the daemon
        stay readable by your non-elevated dashboard.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        If the folder grant or helper refresh fails, the service still starts and works; status
        reports the reason and the fix: run <code className={C}>ezz service repair</code> from an
        Administrator PowerShell as the account that runs Easy DevOps. Repair re-applies the data,
        folder and key permissions, refreshes an installed operator helper, normalises stored
        certificate paths and rewrites the service definition.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        A plain <code className={C}>npm i -g easy-devops</code> does not run the post-update step.
        Use <code className={C}>ezz update</code> from an Administrator PowerShell, or run{" "}
        <code className={C}>ezz service repair</code> once as administrator after installing a new
        version. On Windows, <code className={C}>ezz update</code> hands npm to a detached worker
        that waits for the calling window to exit, writes{" "}
        <code className={C}>update-status.json</code> and{" "}
        <code className={C}>logs/update.log</code>, and the next <code className={C}>ezz</code>{" "}
        start prints the result once — see{" "}
        <a href="/docs/troubleshooting#updating-windows-ebusy" className="text-primary hover:underline">
          Updating on Windows fails with EBUSY
        </a>{" "}
        if an open PM2 daemon or terminal blocks the package folder.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The operator helper task XML is now written as UTF-16 LE with a BOM and validated before
        registration; existing helper installs keep working, and{" "}
        <code className={C}>ezz service repair</code> refreshes an installed helper&apos;s task and version
        when needed.{" "}
        <VersionBadge kind="changed" version="1.4.12" />{" "}
        <code className={C}>ezz operator install --dry-run</code> prints the task definition
        and account without registering anything or needing elevation. Turning on all optional Windows
        Server features with <code className={C}>ezz server enable-all --confirm</code> is opt-in, and{" "}
        <code className={C}>--undo</code> restores the 1.4.11 state — see{" "}
        <a href="#enable-all" className="text-primary hover:underline">
          Turn on every optional feature at once
        </a>{" "}
        and, if an install reports a malformed task XML,{" "}
        <a
          href="/docs/troubleshooting#operator-task-xml-malformed"
          className="text-primary hover:underline"
        >
          the troubleshooting entry
        </a>
        .
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        The daemon runs a once-per-package-version nginx config upgrade on first start: managed
        domain configs get the ACME challenge location on port 443 and an enabled catch-all gets the
        challenge location on ports 80 and 443.{" "}
        <VersionBadge kind="added" version="1.4.10" />{" "}
        <VersionBadge kind="changed" version="1.4.11" />{" "}
        Files are backed up, tested and reloaded; hand-edited
        files are left alone.
      </p>

      <CodeBlock lang="powershell" filename="Administrator PowerShell (only if status reports a failure)">{`ezz service status
# Operator folder access: failed - ...
# Operator helper: failed - version mismatch ...
# Nginx owner: <account> (not the service)
ezz service repair`}</CodeBlock>

      <div className="mt-3 rounded-xl border border-border bg-surface p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">related</div>
        <p className="text-muted leading-relaxed">
          <a href="/docs/service#administrator-rights" className="text-primary hover:underline">
            Which actions need an elevated Administrator
          </a>{" "}
          ·{" "}
          <a href="/docs/pm2-windows-server" className="text-primary hover:underline">
            PM2 on Windows Server
          </a>{" "}
          ·{" "}
          <a href="/docs/troubleshooting#nginx-access-denied" className="text-primary hover:underline">
            nginx reload Access is denied
          </a>{" "}
          ·{" "}
          <a href="/docs/troubleshooting#version-drift" className="text-primary hover:underline">
            Version mismatch
          </a>
        </p>
      </div>

      <DocsPagination
        prev={{ title: "Background Service", href: "/docs/service", section: "Operations" }}
        next={{ title: "PM2 on Windows Server", href: "/docs/pm2-windows-server", section: "Operations" }}
      />
    </DocPage>
  );
}
