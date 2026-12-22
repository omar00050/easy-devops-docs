import type { Metadata } from "next";
import DocsPagination from "@/components/DocsPagination";
import DocPage from "@/components/DocPage";
import SecurityUpdateNotice from "@/components/SecurityUpdateNotice";
import CodeBlock from "@/components/CodeBlock";
import VersionBadge from "@/components/VersionBadge";

export const metadata: Metadata = {
  title: "Troubleshooting",
  description:
    "Find the right Easy DevOps log for each service mode, recover a service stopped by an older update, repair a service that runs an older version than the CLI, confirm what the service is really doing, tell a clean stop from a crash, and fix the known install, UAC, runtime, update EBUSY, operator helper (including the task XML and elevated PowerShell environment), nginx owner, SSL, nginx, certificate and Hub problems.",
  keywords: ["Easy DevOps troubleshooting", "Easy DevOps service recovery", "Easy DevOps 1.4.10", "Easy DevOps 1.4.9", "Easy DevOps 1.4.7", "Easy DevOps 1.4.6", "ezz service recover", "ezz service repair", "WinSW service", "sc.exe query EasyDevOps", "systemctl easy-devops", "service crash loop", "EPERM rename jobs.owner", "version drift", "node.exe is missing from the read-back", "ProgramData is not empty", "daemon-supervisor.cmd", "Hub says PM2 not installed", "does not route the challenge", "automatic renewal does not stop nginx", "needs_stop_confirmation", "Operator folder access failed", "Operator helper failed", "ERROR: The task XML is malformed", "task XML is malformed", "operator-task-failed.xml", "ezz operator install --dry-run", "Join-Path Cannot bind argument to parameter Path because it is null", "elevated PowerShell environment", "nginx Access is denied", "Saved changes not applied yet", "nginx file does not match settings", "backslash certificate paths", "unmanaged certificates", "conflicting server names", "Cloudflare 520 521 522 525", "Cloudflare Flexible redirect loop", "unused certificate renewal", "Updating on Windows fails with EBUSY", "elevation_required", "hand-edited nginx config", "default_server_conflict", "cert_in_use", "replacement_mismatch", "backup did not verify", "config upgrade failed", "boot restore", "sites down after reboot", "could not set the current runtime copy aside", "ssl list FAILING"],
  alternates: { canonical: "/docs/troubleshooting" },
  openGraph: {
    type: "article",
    url: "/docs/troubleshooting",
    siteName: "Easy DevOps",
    title: "Troubleshooting",
    description:
      "Logs per mode, service state, clean stop versus crash, and the fixes for known issues.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Troubleshooting",
    description:
      "Logs per mode, service state, clean stop versus crash, and the fixes for known issues.",
  },
};

const C = "font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded";

const badgeBase =
  "ml-2 inline-flex items-center rounded border px-1.5 py-0.5 align-middle font-mono text-[9px] font-bold uppercase tracking-wider";
const badgeFixed = `${badgeBase} border-primary/25 bg-primary/10 text-primary`;
const badgeAny = `${badgeBase} border-border bg-surface text-muted`;
const badge143 = `${badgeBase} border-primary/25 bg-primary/10 text-primary`;
const badge145 = `${badgeBase} border-primary/25 bg-primary/10 text-primary`;
const badge147 = `${badgeBase} border-primary/25 bg-primary/10 text-primary`;
const badge147only = `${badgeBase} border-amber-500/30 bg-amber-500/10 text-amber-500`;
const badge1410 = `${badgeBase} border-primary/25 bg-primary/10 text-primary`;
const badgeCurrent = `${badgeBase} border-primary/25 bg-primary/10 text-primary`;

export default function TroubleshootingPage() {
  return (
    <DocPage
      section="Operations"
      title="Troubleshooting"
      description="Start with the log for the mode this server runs in, then with what the service manager actually reports. Most problems end there; the rest are listed below with their fix."
    >
      <SecurityUpdateNotice />

      <h2 id="logs" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Logs, per mode
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Which file to open depends on how Easy DevOps runs here. The mode decides the supervisor,
        and the supervisor decides the log names:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Mode</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Log</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What is in it</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Windows Server</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary leading-relaxed align-top">
              C:\ProgramData\easy-devops\logs\EasyDevOps.wrapper.log<br />
              C:\ProgramData\easy-devops\logs\EasyDevOps.out.log<br />
              C:\ProgramData\easy-devops\logs\EasyDevOps.err.log
            </td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">
              WinSW start and stop records; then the daemon&apos;s output, then its errors. The service runs as <code className={C}>NT SERVICE\EasyDevOps</code>.
            </td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Windows Personal</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary leading-relaxed align-top">
              %APPDATA%\easy-devops\daemon-supervisor.log
            </td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">
              The Startup-folder supervisor, which runs while the user is logged in. <code className={C}>ezz service status</code> prints the exact path.
            </td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Linux</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary leading-relaxed align-top">
              journalctl -u easy-devops
            </td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">
              The stream of the systemd unit <code className={C}>easy-devops.service</code>, including every start and stop.
            </td>
          </tr>
        </tbody>
      </table>
      <CodeBlock lang="bash" filename="terminal">{`# any mode: the most recent daemon output and errors
ezz service logs

# Linux: the same stream from the unit, last 100 lines or live
journalctl -u easy-devops -n 100 --no-pager
journalctl -u easy-devops -f`}</CodeBlock>

      <div className="mb-10 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">note</div>
        <p className="text-muted leading-relaxed">
          The wrapper log exists only where WinSW runs — Windows Server mode. In Personal mode there
          is no wrapper, so <code className={C}>daemon-supervisor.log</code> is the log to read;{" "}
          <code className={C}>ezz service status</code> prints where it is.
        </p>
      </div>

      <h2 id="check-the-state" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Check the state
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        In 1.4.1, <code className={C}>ezz service status</code> asks Windows or systemd directly, so
        its answer agrees with <code className={C}>sc query</code> and with the daemon heartbeat. If
        the stored record and Windows disagree, it says so and tells you to run{" "}
        <code className={C}>ezz service install</code>.
      </p>
      <CodeBlock lang="powershell" filename="PowerShell (Administrator)">{`ezz service status

# the Service Control Manager's own view
sc.exe query EasyDevOps
sc.exe qc EasyDevOps
Get-Service EasyDevOps

# services.msc lists it as "Easy DevOps"`}</CodeBlock>

      <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">important</div>
        <p className="text-muted leading-relaxed">
          In PowerShell, type <code className={C}>sc.exe</code> — never <code className={C}>sc</code>.{" "}
          <code className={C}>sc</code> is PowerShell&apos;s alias for{" "}
          <code className={C}>Set-Content</code>, so it silently writes a file instead of querying the
          service. In <strong className="text-foreground">cmd</strong>,{" "}
          <code className={C}>sc query EasyDevOps</code> works as expected.
        </p>
      </div>

      <CodeBlock lang="bash" filename="Linux">{`systemctl status easy-devops
systemctl is-enabled easy-devops   # does it start by itself?`}</CodeBlock>

      <h2 id="clean-stop-or-crash" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Clean stop or crash
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        The same stop and restart can be routine or a failure. The wording in the logs is what
        separates them:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Signal</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Clean stop or restart</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Crash</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 text-xs font-semibold text-foreground whitespace-nowrap">out.log<br /><span className="font-normal text-muted">(Server mode)</span></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed font-mono">Received SIGINT. Stopping...<br />Stopped.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">ends with an error or a stack trace, with no stopping line before the exit</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-xs font-semibold text-foreground whitespace-nowrap">wrapper.log</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Stopping EasyDevOps, then <span className="font-mono">Process &lt;pid&gt; canceled with code 0</span>; a restart then shows <span className="font-mono">Starting WinSW in service mode</span> and <span className="font-mono">Started process &lt;pid&gt;</span></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">the process exits with a non-zero code, and the next start is WinSW reacting to that exit</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-xs font-semibold text-foreground whitespace-nowrap">Timing</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">only the restart you asked for — a stop, restart, update or repair</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">WinSW restarts it after 5 s, then 20 s, then every minute</td>
          </tr>
        </tbody>
      </table>

      <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">note</div>
        <p className="text-muted leading-relaxed">
          <code className={C}>Starting WinSW in console mode</code> lines are written every time a
          command calls the wrapper — install, status and the rest. They are not restarts.
        </p>
      </div>

      <p className="text-sm text-muted leading-relaxed mb-4">
        <code className={C}>ezz service status</code> calls it a crash loop only when it finds three
        or more real, service-mode process starts within ten minutes that were not clean restarts. A
        single failure is reported as a failure, not as a loop.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        On Linux the same distinction is in <code className={C}>journalctl</code>:
      </p>
      <CodeBlock lang="text" filename="journalctl -u easy-devops">{`Stopped easy-devops.service.                          # a clean stop
Main process exited, code=exited, status=1/FAILURE     # a crash
Scheduled restart job                                  # systemd will try again`}</CodeBlock>

      <h2 id="known-problems" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Known problems and fixes
      </h2>
      <div className="mb-6 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">warning</div>
        <p className="text-muted leading-relaxed">
          <strong className="text-foreground">Windows Server: 1.4.12 – 1.4.14 are not recommended, 1.4.15 still fails PowerShell scripts in deploy steps through the helper, 1.4.16 refuses Hub process actions on helper-deployed apps, and 1.4.17 and earlier do not bring PM2 apps back after a reboot without sign-in.</strong>{" "}
          Upgrade to 1.4.18 or later. The per-version summary and the{" "}
          <code className={C}>ezz update</code> EBUSY workaround are in{" "}
          <a href="/docs/windows-server#known-issues-windows-server" className="text-primary hover:underline">
            Known issues on Windows Server
          </a>
          . Linux and Windows Personal are not affected by these Windows Server issues.
        </p>
      </div>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Each entry is the symptom you saw, the cause, and the fix. Version numbers name the release
        that changed the behaviour. Every entry carries a label: problems marked{" "}
        <span className={badgeFixed}>fixed in 1.4.1</span> can only be met by people who installed
        1.4.0 — update to 1.4.1 or later; problems marked{" "}
        <span className={badgeAny}>any version</span> can still happen on the current release;
        entries marked <span className={badge143}>new in 1.4.3</span> or{" "}
        <span className={badge143}>fixed in 1.4.3</span> describe how administrator rights work
        since 1.4.3. Entries marked <span className={badge147}>fixed in 1.4.7</span> cover the
        upgrade failures found while the 1.4.4–1.4.6 security fixes were being applied, and two
        daemon problems found on the same servers — the version drift and the state-file crash.
        Entries marked <span className={badge147only}>1.4.7 only</span> are problems in 1.4.7
        itself, found on real Windows servers after it was published: 1.4.8 will fix them, and until
        then each entry gives the commands that keep that server running. Entries marked{" "}
        <span className={badge1410}>new in 1.4.10</span> cover the checks, messages and fixes added
        in 1.4.10. Entries marked <span className={badgeCurrent}>new in this release</span> cover
        the operator helper (including the task XML and elevated PowerShell fixes), service-owned nginx,
        the detached Windows update worker, pending nginx changes and the certificate and Cloudflare
        checks added since.
      </p>

      <h3 id="runtime-read-back-1-4-7" className="text-base font-bold mt-8 mb-3 text-foreground">
        Windows Server, 1.4.7: install or recover stops at &quot;runtime … node.exe is missing from
        the read-back&quot;
        <span className={badge147only}>1.4.7 only</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> In Server mode,{" "}
        <code className={C}>ezz service install</code> or <code className={C}>ezz service repair</code>{" "}
        stops at the runtime step with{" "}
        <code className={C}>
          verifying the new permissions failed: C:\ProgramData\easy-devops\runtime\node.exe is
          missing from the read-back. The previous permissions were restored.
        </code>{" "}
        Install then ends with <code className={C}>The service files could not be protected.</code>{" "}
        <code className={C}>ezz service recover</code> stops at the same check, but says{" "}
        <code className={C}>The permissions were not changed back automatically.</code>
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> 1.4.7 checks the new permissions by
        running <code className={C}>icacls &quot;&lt;runtime&gt;\*&quot; /T /C</code> over the
        whole <code className={C}>runtime</code> tree and looking for{" "}
        <code className={C}>node.exe</code> in the output it captured — and a command&apos;s
        captured output is kept only in its last 64 KiB. The tree holds about 10,700 files, so the
        beginning of the listing, which is where the runtime folder&apos;s own files appear,{" "}
        <code className={C}>node.exe</code> among them, is gone before the check parses it. A file
        that was never seen is then reported as missing.{" "}
        <strong className="text-foreground">Nothing is locked and no permission was lost.</strong>{" "}
        Install and repair save the previous permissions first and put them back when the check
        fails; recover has no saved copy, so it leaves the access lists it just wrote in place. On
        the servers where this happened the real permissions were correct:{" "}
        <code className={C}>node.exe</code> and <code className={C}>EasyDevOps.exe</code> inherit{" "}
        <code className={C}>NT AUTHORITY\SYSTEM</code> full control,{" "}
        <code className={C}>BUILTIN\Administrators</code> full control, <code className={C}>Users</code>{" "}
        read and execute, and <code className={C}>NT SERVICE\EasyDevOps</code> read and execute;
        the data folder gives the service account modify.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">How to check, read-only.</strong> From an Administrator
        PowerShell — none of these commands changes anything:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{String.raw`icacls "C:\ProgramData\easy-devops\runtime\node.exe"
icacls "C:\ProgramData\easy-devops\bin\EasyDevOps.exe"
icacls "C:\ProgramData\easy-devops"
sc.exe query EasyDevOps`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        A good result looks like this:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-3">
        <li>
          Both files list <code className={C}>NT AUTHORITY\SYSTEM</code> with{" "}
          <code className={C}>(F)</code> or <code className={C}>(I)(F)</code>,{" "}
          <code className={C}>BUILTIN\Administrators</code> with <code className={C}>(F)</code>, and{" "}
          <code className={C}>NT SERVICE\EasyDevOps</code> with <code className={C}>(RX)</code>{" "}
          (inherited reads <code className={C}>(I)(RX)</code>).
        </li>
        <li>
          <code className={C}>C:\ProgramData\easy-devops</code> lists{" "}
          <code className={C}>NT SERVICE\EasyDevOps</code> with <code className={C}>(OI)(CI)(M)</code>,
          next to SYSTEM and Administrators.
        </li>
        <li>
          <code className={C}>sc.exe query EasyDevOps</code> prints{" "}
          <code className={C}>STATE : 1 STOPPED</code> or{" "}
          <code className={C}>STATE : 4 RUNNING</code>. The error{" "}
          <code className={C}>[SC] OpenService FAILED 1060</code> only means the service is not
          registered.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-2">
        If a file shows no entries at all, or an administrator gets{" "}
        <code className={C}>Access is denied</code>, then the permissions really are broken: use{" "}
        <a href="#service-stopped-after-update-1-4-4" className="text-primary hover:underline">
          the 1.4.4–1.4.6 recovery entry
        </a>{" "}
        instead of this one.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">How to run now.</strong> The check that failed runs
        after registration, so the service exists and only needs starting:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{`sc.exe start EasyDevOps
ezz service status`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        If <code className={C}>sc.exe query EasyDevOps</code> printed{" "}
        <code className={C}>1060</code> instead, run <code className={C}>ezz service install</code>{" "}
        once from the Administrator PowerShell. On 1.4.7 it can stop at this same check, and it
        registers the service before it gets there — so run{" "}
        <code className={C}>sc.exe start EasyDevOps</code> afterwards, then{" "}
        <code className={C}>ezz service status</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        The daemon comes up, connects to the Hub and does its work.{" "}
        <code className={C}>Service version</code> may name 1.4.7 while{" "}
        <code className={C}>CLI version</code> names another release — that is the{" "}
        <a href="#version-drift" className="text-primary hover:underline">version drift</a> entry,
        and it is not caused by this one.
      </p>
      <div className="mb-6 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">note</div>
        <p className="text-muted leading-relaxed mb-2">
          In this state the three warnings <code className={C}>ezz service status</code> prints are
          false. They come from the install record that the failed step never finished writing, not
          from the access lists on disk:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-muted leading-relaxed">
          <li>
            <code className={C}>
              the service has no access to … — a path in Settings changed since it was installed
            </code>
          </li>
          <li>
            <code className={C}>
              The service files have no recorded permission check, so they may be missing or out of
              date.
            </code>
          </li>
          <li>
            <code className={C}>
              Starting and stopping the service, and writing its data, need an Administrator terminal
              for your account.
            </code>
          </li>
        </ul>
        <p className="text-muted leading-relaxed mt-2">
          Each one tells you to run <code className={C}>ezz service repair</code>. The commands
          above are the answer instead.
        </p>
      </div>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">
          On 1.4.7, do not run <code className={C}>ezz service repair</code> or{" "}
          <code className={C}>ezz service recover</code>.
        </strong>{" "}
        Both run the same check. On a server whose service still runs an older runtime, repair also
        replaces the runtime copy, fails at the same step, puts the previous copy back and restarts
        the service on it — the rollback works, and it leaves the server on the old version, so
        repair can never move that server to 1.4.7.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">When 1.4.8 is out.</strong> From an Administrator
        PowerShell:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{`npm i -g easy-devops@1.4.8
ezz service repair`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        1.4.8 will verify the folder, then the required files one by one, and scan the tree only for
        access lists that are empty — nothing is parsed from a captured, size-limited listing any
        more — and it will put the previous permissions back whenever a check fails, in install,
        repair, recover and the post-update step alike. Run repair once after the update; nothing
        else is needed.
      </p>

      <h3 id="programdata-not-empty" className="text-base font-bold mt-8 mb-3 text-foreground">
        Install refuses: C:\ProgramData\easy-devops is not empty
        <span className={badge147only}>1.4.7 only</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong>{" "}
        <code className={C}>ezz service install</code> stops before it changes anything with{" "}
        <code className={C}>
          C:\ProgramData\easy-devops is not empty. Move or remove its contents first; nothing has
          been changed.
        </code>{" "}
        Meanwhile <code className={C}>ezz service status</code> shows{" "}
        <code className={C}>Mechanism</code> as{" "}
        <code className={C}>Startup-folder supervisor</code> and <code className={C}>Installed</code>{" "}
        as <code className={C}>no</code>, there is no Windows service, and the CLI is clearly using
        a different, near-empty database.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> An earlier Server-mode install put its
        data in <code className={C}>C:\ProgramData\easy-devops</code>, and the Server-mode marker —
        the file <code className={C}>C:\ProgramData\easy-devops\.server-mode</code> — is gone. That
        marker, not the service&apos;s running state, is what selects ProgramData, so the CLI
        started a new database in <code className={C}>%APPDATA%\easy-devops</code> with four keys:{" "}
        <code className={C}>config</code>, <code className={C}>system-detection</code>,{" "}
        <code className={C}>update-pre-dashboard</code> and <code className={C}>service-state</code>.
        Install then tries to move <code className={C}>%APPDATA%</code> into a ProgramData folder
        that already has content, and refuses. The refusal is correct — but do not remove the
        folder: it holds the real data.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Step 1 — find which database holds the real data.</strong>{" "}
        This is read-only. It prints the key count, the key <em>names</em> only, the file size and
        the modified time for both databases; it never prints a value, and it opens each file with{" "}
        <code className={C}>readonly: true, fileMustExist: true</code> through the{" "}
        <code className={C}>better-sqlite3</code> module of the installed package — not the copy
        under <code className={C}>runtime</code>, whose files may be unreadable in this state:
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{String.raw`$module = Join-Path (npm root -g) 'easy-devops\node_modules\better-sqlite3'
$files  = @('C:\ProgramData\easy-devops\easy-devops.sqlite',
            (Join-Path $env:APPDATA 'easy-devops\easy-devops.sqlite'))
$code = @'
const D = require(process.argv[1]);
const fs = require('fs');
for (const file of process.argv.slice(2)) {
  if (!fs.existsSync(file)) { console.log(file + '\n  not present'); continue; }
  const db = new D(file, { readonly: true, fileMustExist: true });
  const keys = db.prepare('SELECT key FROM gooddb ORDER BY key').all().map((r) => r.key);
  const stat = fs.statSync(file);
  console.log(file);
  console.log('  keys: ' + keys.length);
  console.log('  names: ' + keys.join(', '));
  console.log('  size: ' + stat.size + ' bytes');
  console.log('  modified: ' + stat.mtime.toISOString());
  db.close();
}
'@
& node -e $code $module @files`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        The table is <code className={C}>gooddb</code> and there are only two columns,{" "}
        <code className={C}>key</code> and <code className={C}>value</code>, so selecting{" "}
        <code className={C}>key</code> cannot print a setting, a token or a password. More keys
        means the real data: on the affected server ProgramData held 15 keys —{" "}
        <code className={C}>domains</code>, <code className={C}>hub-link</code>,{" "}
        <code className={C}>hub-permissions</code>, <code className={C}>sslAutoRenewState</code> and
        the rest — while <code className={C}>%APPDATA%</code> held the four listed above.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Step 2 — stop everything that uses the data.</strong> A
        Windows service, if one is registered, then any open <code className={C}>ezz</code> window
        and the dashboard:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`sc.exe query EasyDevOps   # 1060 means it is not registered
sc.exe stop EasyDevOps    # only when it is registered and running
ezz service status        # the daemon lock must say no daemon is running`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Step 3 — back up the data only.</strong> This copies
        everything except the code folders — <code className={C}>runtime</code>,{" "}
        <code className={C}>runtime.prev</code> and <code className={C}>bin</code> — for
        ProgramData, and everything for <code className={C}>%APPDATA%</code>. Robocopy exit codes 0
        to 7 mean success; 8 or more is a failure:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{String.raw`$date = Get-Date -Format yyyy-MM-dd
robocopy "C:\ProgramData\easy-devops" "C:\easy-devops-backup-$date\programdata" /E /COPY:DAT /XD runtime runtime.prev bin
if ($LASTEXITCODE -ge 8) { "the ProgramData copy failed with $LASTEXITCODE — stop here" }
robocopy "$env:APPDATA\easy-devops" "C:\easy-devops-backup-$date\appdata" /E /COPY:DAT
if ($LASTEXITCODE -ge 8) { "the %APPDATA% copy failed with $LASTEXITCODE — stop here" }`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        Check that each copied database is the same size as the original before you go on, in the
        same PowerShell window:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{String.raw`Get-Item "C:\easy-devops-backup-$date\programdata\easy-devops.sqlite",
                "C:\easy-devops-backup-$date\appdata\easy-devops.sqlite",
                "C:\ProgramData\easy-devops\easy-devops.sqlite",
                "$env:APPDATA\easy-devops\easy-devops.sqlite" |
  Select-Object FullName, Length, LastWriteTime`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Step 4a — ProgramData holds the real data</strong> (the
        server above: 15 keys against 4). Rename the near-empty per-user folder aside — never
        delete it — restore the marker, and install:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{String.raw`Rename-Item "$env:APPDATA\easy-devops" "easy-devops.unused-$(Get-Date -Format yyyy-MM-dd)"

$marker = [ordered]@{
  enabledAt    = (Get-Date).ToUniversalTime().ToString('o')
  migratedFrom = "$env:APPDATA\easy-devops"
  backup       = $null
}
Set-Content -Path 'C:\ProgramData\easy-devops\.server-mode' -Value (ConvertTo-Json -InputObject $marker -Compress) -Encoding ascii
Get-Content 'C:\ProgramData\easy-devops\.server-mode'   # one JSON line

ezz service install`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <code className={C}>.server-mode</code> is the exact name and location 1.4.7 expects, and
        one JSON line with <code className={C}>enabledAt</code>,{" "}
        <code className={C}>migratedFrom</code> and <code className={C}>backup</code> is the content
        its install writes. 1.4.7 only checks that the file exists and is a regular file, so the
        content is for your own reference and for later releases. With the marker back, install no
        longer migrates: it uses <code className={C}>C:\ProgramData\easy-devops</code> as it is and
        never touches the renamed folder. On 1.4.7 it can then still stop at the runtime read-back
        in the entry above — the data is already in place, so start the service with{" "}
        <code className={C}>sc.exe start EasyDevOps</code> and follow that entry.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">
          Step 4b — <code className={C}>%APPDATA%</code> holds the real data
        </strong>{" "}
        (it has the more keys). Rename ProgramData aside and let install migrate the per-user data:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{String.raw`Rename-Item "C:\ProgramData\easy-devops" "easy-devops.old-$(Get-Date -Format yyyy-MM-dd)"
ezz service install`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        Install copies and verifies <code className={C}>%APPDATA%</code>, keeps the original as{" "}
        <code className={C}>%APPDATA%\easy-devops.backup-&lt;date-time&gt;</code>, writes the
        marker, protects <code className={C}>bin</code> and <code className={C}>runtime</code>, and
        starts the service. If it stops at the runtime step, the entry above applies.
      </p>
      <div className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">warning</div>
        <p className="text-muted leading-relaxed">
          Never delete either folder, and never copy one database over the other by hand while a
          process may have it open. Keep <code className={C}>C:\easy-devops-backup-&lt;date&gt;</code>{" "}
          until the service has run for a few days. 1.4.8 will do this automatically: it will detect
          a ProgramData folder that holds an Easy DevOps database while the marker is missing, show
          both databases — key count, size, modified time and key names only — and offer these same
          two choices, with the folder with more keys as the default.
        </p>
      </div>

      <h3 id="personal-launcher-on-server" className="text-base font-bold mt-8 mb-3 text-foreground">
        Repair installed the Startup launcher on Windows Server
        <span className={badge147only}>1.4.7 only</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On a Windows Server with no service
        registered (<code className={C}>sc.exe query EasyDevOps</code> says{" "}
        <code className={C}>1060</code>), <code className={C}>ezz service repair</code> reports
        success and <code className={C}>ezz service status</code> then shows{" "}
        <code className={C}>Mechanism</code> as{" "}
        <code className={C}>Startup-folder supervisor</code>. Nothing starts at boot on
        that server: the daemon it set up runs only while the user who ran repair is signed in.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> 1.4.7 chooses the mechanism from the
        recorded mode, not from the Windows edition, and with no Server-mode marker nothing says
        Server. With no service registered, repair therefore finishes by setting up the Personal
        launcher, which is the right answer on a Windows desktop and the wrong one on a Server
        edition. It writes exactly two files:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-3">
        <li>
          The supervisor, <code className={C}>%APPDATA%\easy-devops\daemon-supervisor.cmd</code>,
          which runs the daemon and restarts it.
        </li>
        <li>
          The Startup entry,{" "}
          <code className={C}>
            %APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup\easy-devops-daemon.cmd
          </code>
          , which starts that supervisor when you sign in.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">1. Find a running supervisor or daemon, read-only:</strong>
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -like '*easy-devops*' } | Select-Object ProcessId, Name, CommandLine`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        Stop <strong className="text-foreground">only</strong> the Easy DevOps processes it
        lists — the <code className={C}>cmd.exe</code> running{" "}
        <code className={C}>daemon-supervisor.cmd</code> and the <code className={C}>node.exe</code>{" "}
        running <code className={C}>daemon</code> from it:
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`Stop-Process -Id <ProcessId>`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <code className={C}>ezz service stop</code> does the same thing in this mode: it writes the
        stop request the supervisor and the daemon both watch, the daemon exits and the supervisor
        does not restart it. It leaves the two files in place, so continue below.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">2. Copy both files to a backup folder, then remove only those two:</strong>
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{String.raw`$backup = "C:\easy-devops-launcher-backup-$(Get-Date -Format yyyy-MM-dd)"
New-Item -ItemType Directory -Path $backup -Force | Out-Null
Copy-Item "$env:APPDATA\easy-devops\daemon-supervisor.cmd" $backup
Copy-Item "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\easy-devops-daemon.cmd" $backup

Remove-Item "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup\easy-devops-daemon.cmd"
Remove-Item "$env:APPDATA\easy-devops\daemon-supervisor.cmd"`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        Nothing else in the data folder is removed: the database, the settings,{" "}
        <code className={C}>daemon-supervisor.log</code> and every other file stay where they are.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">3. Install the real service</strong> from an
        Administrator PowerShell:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{`ezz service install
ezz service status      # Mechanism      Windows Service (WinSW)`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        If <code className={C}>C:\ProgramData\easy-devops</code> is not empty, read{" "}
        <a href="#programdata-not-empty" className="text-primary hover:underline">
          the entry above
        </a>{" "}
        first: install refuses that folder until the database question is settled, and on 1.4.7 it
        can then stop at the runtime read-back. 1.4.8 will never set up the Personal launcher on a
        Server edition: with no service registered it will say the service is not installed and
        offer <code className={C}>ezz service install</code>, and an install or repair that finds
        these two files on a Server edition will copy them to a backup folder and remove them.
      </p>

      <h3 id="service-stopped-after-update-1-4-4" className="text-base font-bold mt-8 mb-3 text-foreground">
        The service stopped after updating to 1.4.4–1.4.6
        <span className={badge147}>fixed in 1.4.7</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The update finishes or exits part way
        through and the background service does not come back. On Windows Server, repair can then
        report <code className={C}>EPERM</code> while reading{" "}
        <code className={C}>C:\ProgramData\easy-devops\bin\EasyDevOps.exe</code>, or Windows can say
        that starting the service was refused for this account. On Linux, systemd can remain in a
        restart loop after an update from 1.4.3. The daemon reports that it cannot initialize{" "}
        <code className={C}>/root/.config/easy-devops/easy-devops.sqlite</code> and suggests checking
        write access even though it runs as root.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The affected upgrades could leave a mixed
        package, pinned runtime and service definition. On Windows Server, file protection could
        leave files beneath <code className={C}>bin</code> and <code className={C}>runtime</code> with
        empty access-control lists, so even an elevated administrator could not read the service
        binary. The recorded service descriptor still granted SYSTEM and Administrators full control,
        so the recorded failure was in the file DACLs. On Linux, the database startup message hid the
        operating-system or native-module error that actually stopped the daemon.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        Read the{" "}
        <a href="/docs/security-advisories" className="text-primary hover:underline">
          security advisory and upgrade steps
        </a>{" "}
        before changing anything. Install 1.4.7 first. If the CLI runs, recovery is one command on
        each platform:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{`ezz --version
ezz service status
ezz service recover
ezz service status`}</CodeBlock>
      <CodeBlock lang="bash" filename="Linux">{`ezz --version
ezz service status
ezz service recover
ezz service status`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-3">
        On Windows, 1.4.7 first restores access to the code folders, then runs the normal repair. On
        Linux, it repairs the pinned runtime link, regenerates the unit and restarts it. Check that
        the service manager reports running, the daemon heartbeat advances, and{" "}
        <code className={C}>ezz service status</code> shows the same version on{" "}
        <code className={C}>Service version</code> and <code className={C}>CLI version</code>. On
        Windows Server, <code className={C}>EasyDevOps.out.log</code> must start with{" "}
        <code className={C}>Easy DevOps daemon v1.4.7</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">If <code className={C}>ezz</code> cannot start on
        Windows,</strong> open PowerShell as Administrator. First record the descriptor and the two
        code-folder ACLs:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{String.raw`whoami /groups
sc.exe qc EasyDevOps
sc.exe sdshow EasyDevOps
icacls "C:\ProgramData\easy-devops\bin"
icacls "C:\ProgramData\easy-devops\runtime"
icacls "C:\ProgramData\easy-devops\bin\EasyDevOps.exe"
icacls "C:\ProgramData\easy-devops\runtime\node.exe"
icacls "C:\ProgramData\easy-devops\runtime\app\src\cli\index.js"`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        If <code className={C}>icacls</code> shows no entries for a file, reset only the files beneath{" "}
        <code className={C}>bin</code> and <code className={C}>runtime</code>, then give the service
        account read and execute access on both folders:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{String.raw`icacls "C:\ProgramData\easy-devops\bin\*" /reset /T /C /Q
icacls "C:\ProgramData\easy-devops\runtime\*" /reset /T /C /Q
icacls "C:\ProgramData\easy-devops\bin" /grant "NT SERVICE\EasyDevOps:(OI)(CI)RX"
icacls "C:\ProgramData\easy-devops\runtime" /grant "NT SERVICE\EasyDevOps:(OI)(CI)RX"
sc.exe start EasyDevOps`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        If a reset is denied, take ownership of those files for Administrators and repeat
        the reset and the two grants:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{String.raw`icacls "C:\ProgramData\easy-devops\bin\*" /setowner *S-1-5-32-544 /T /C /Q
icacls "C:\ProgramData\easy-devops\runtime\*" /setowner *S-1-5-32-544 /T /C /Q`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        If even that is denied — the elevated token itself is refused — run the same reset
        and grant blocks as LocalSystem. This is the fallback{" "}
        <code className={C}>ezz service recover</code> prints for that case: a SYSTEM
        PowerShell from a PsExec that is already on the machine, or a one-shot scheduled
        task whose user is SYSTEM. <code className={C}>whoami</code> must print{" "}
        <code className={C}>nt authority\system</code>. Leave the SYSTEM session as soon as
        the ACLs are repaired, and do not use it to edit the database or the service
        settings.
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{String.raw`psexec -s -i powershell.exe
whoami   # nt authority\system`}</CodeBlock>
      <div className="mb-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">warning</div>
        <p className="text-muted leading-relaxed">
          Never run a recursive ACL reset on the whole{" "}
          <code className={C}>C:\ProgramData\easy-devops</code> tree. The database, settings,
          certificates, deployments and logs are user data. These commands touch only the separate
          code folders. Do not guess a replacement for the service descriptor shown by{" "}
          <code className={C}>sc.exe sdshow</code>.
        </p>
      </div>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">If <code className={C}>ezz</code> cannot start on
        Linux,</strong> preserve the unit and journal, then test the pinned runtime and database
        without changing them:
      </p>
      <CodeBlock lang="bash" filename="Linux">{`sudo systemctl cat easy-devops.service
sudo systemctl show easy-devops.service -p User -p ExecStart -p FragmentPath -p DropInPaths
sudo journalctl -u easy-devops.service -b -n 100 --no-pager
sudo ls -la /root/.config/easy-devops/

cd /usr/lib/node_modules/easy-devops
sudo npm ls better-sqlite3 good.db
sudo ls -la node_modules/better-sqlite3/build/Release/

sudo /root/.config/easy-devops/runtime/node -e 'const D=require("better-sqlite3");const db=new D("/root/.config/easy-devops/easy-devops.sqlite",{readonly:true,fileMustExist:true});console.log(db.prepare("select name from sqlite_master").all())'

sudo cp /root/.config/easy-devops/easy-devops.sqlite /tmp/ez-copy.sqlite && sudo node -e 'const D=require("better-sqlite3");new D("/tmp/ez-copy.sqlite").exec("create table if not exists _t(x)");console.log("write OK")'

sudo fuser -v /root/.config/easy-devops/easy-devops.sqlite*`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        Then follow the answer, not a guess. Each result has one safe fix:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-3">
        <li>
          <strong className="text-foreground">The module does not load</strong> —{" "}
          <code className={C}>npm ls</code> fails, the <code className={C}>build/Release</code>{" "}
          folder has no <code className={C}>better_sqlite3.node</code>, or the error names{" "}
          <code className={C}>NODE_MODULE_VERSION</code> or a different Node: rebuild it in the
          package folder with the Node the service runs:{" "}
          <code className={C}>cd /usr/lib/node_modules/easy-devops &amp;&amp; sudo npm rebuild better-sqlite3</code>.
        </li>
        <li>
          <strong className="text-foreground">
            The read-only open fails with <code className={C}>SQLITE_CORRUPT</code> or{" "}
            <code className={C}>SQLITE_NOTADB</code>
          </strong>{" "}
          — stop. Keep the database and its <code className={C}>-wal</code> and{" "}
          <code className={C}>-shm</code> files, take a copy, and report it with the exact
          error. Do not delete or recreate it.
        </li>
        <li>
          <strong className="text-foreground">
            <code className={C}>fuser</code> names a process
          </strong>{" "}
          — a leftover process from the failed update still holds the database. Identify it,
          stop only that confirmed leftover Easy DevOps process, then start the service again.
        </li>
        <li>
          <strong className="text-foreground">
            The read-only open and the copy both succeed
          </strong>{" "}
          — the database is fine. Install 1.4.7 and run{" "}
          <code className={C}>ezz service recover</code>: it rewrites the unit from a valid
          template and restarts the service.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-3">
        A malformed unit is the other half of this failure. If{" "}
        <code className={C}>systemctl cat</code> shows <code className={C}>Environment=</code>{" "}
        lines in <code className={C}>[Unit]</code>, or a line that ends in a comment, the unit
        was written by 1.4.4–1.4.6. 1.4.7 builds it from a template and puts every{" "}
        <code className={C}>Environment=</code> line in <code className={C}>[Service]</code>, so{" "}
        <code className={C}>ezz service recover</code> replaces it. Do not edit the installed
        unit by hand and expect the next repair to keep the edit. Read{" "}
        <a href="/docs/security-advisories" className="text-primary hover:underline">
          the advisory
        </a>{" "}
        and the{" "}
        <a href="/docs/maintenance" className="text-primary hover:underline">update guide</a>, and
        ask for help with the collected output if the database check fails.
      </p>

      <h3 id="version-drift" className="text-base font-bold mt-8 mb-3 text-foreground">
        Version mismatch: the service runs a different version than the CLI
        <span className={badgeAny}>any version</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> In Windows Server mode,{" "}
        <code className={C}>ezz --version</code> reports one version while{" "}
        <code className={C}>ezz service status</code> shows a different{" "}
        <code className={C}>Service version</code>, or{" "}
        <code className={C}>C:\ProgramData\easy-devops\logs\EasyDevOps.out.log</code> starts
        with an older <code className={C}>Easy DevOps daemon v…</code> line. Since 1.4.7{" "}
        <code className={C}>ezz</code> prints a warning naming both versions on every command
        except <code className={C}>daemon</code> and the repair and recover commands themselves.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The service does not run the package
        you type. It runs its own copy under{" "}
        <code className={C}>C:\ProgramData\easy-devops\runtime</code>, which only an
        administrator may replace. A plain{" "}
        <code className={C}>npm install -g easy-devops</code> updates the CLI and nothing else,
        so before 1.4.7 the service kept running the old code — including the security problems
        it was supposed to fix — and nothing said so. This check is Windows Server only: on Linux
        and in Windows Personal mode the service runs the package the CLI runs, so there is no
        second copy to compare.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">What it means.</strong> The background service is running a
        different Easy DevOps version from the CLI you just typed. It is not a crash: the service kept
        the old code, with the old limits. On Windows Server the service has its own copy under{" "}
        <code className={C}>C:\ProgramData\easy-devops\runtime\app</code>, so an update that only
        changes the global npm package — a plain <code className={C}>npm i -g easy-devops</code>, or a
        new per-user Node — leaves the service behind. On Linux the unit and the CLI can disagree the
        same way after an npm update or a runtime change.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix on Windows Server.</strong> From an Administrator
        PowerShell:
      </p>
      <CodeBlock lang="powershell" filename="Windows Server, Administrator PowerShell">{`ezz service status      # Service version and CLI version
ezz service repair      # copies the installed package to the runtime
ezz service status      # both versions now match`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix on Linux.</strong> From a terminal:
      </p>
      <CodeBlock lang="bash" filename="Linux">{`ezz service status
sudo ezz service repair
ezz service status`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-3">
        After a plain <code className={C}>npm i -g easy-devops</code>, the next ordinary
        command — <code className={C}>ezz service status</code>, for example — notices that
        the two versions differ and offers the fix: <code className={C}>Y</code> relaunches
        as administrator and runs <code className={C}>ezz service repair</code>; on Linux
        the <code className={C}>sudo ezz service repair</code> command is printed. A script,
        a pipe or CI gets the warning and the exact command only. Nothing repairs itself on
        purpose: a repair replaces the code the service runs, so it stays a decision you
        make. The background service cannot update its own files — it runs its own copy as
        the service account, and replacing that copy needs an administrator — so that
        command has to be run once, by a person. If the versions still differ afterwards,
        the runtime copy could not be replaced — read{" "}
        <code className={C}>ezz service status</code> for the reason and the wrapper log.
        <code className={C}>ezz update</code> does both steps for you in one command.
      </p>

      <h3 id="daemon-eperm-rename" className="text-base font-bold mt-8 mb-3 text-foreground">
        The daemon crashed with EPERM renaming jobs.owner
        <span className={badge147}>fixed in 1.4.7</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows,{" "}
        <code className={C}>EasyDevOps.err.log</code> contains{" "}
        <code className={C}>[daemon] uncaught exception</code> with{" "}
        <code className={C}>EPERM: operation not permitted, rename &apos;…\jobs.owner.&lt;pid&gt;.tmp&apos; -&gt; &apos;…\jobs.owner&apos;</code>{" "}
        and the service restarts in a loop, so monitoring, notifications and the Hub keep
        dropping.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Every small state file is written by
        renaming a temporary file over the old one. On Windows that rename is refused while
        another process has the target open, even for a moment — the CLI reading the lock, the
        dashboard reading the marker. 1.4.6 treated that refusal as fatal.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.7 and restart the
        service. Each write now retries briefly on <code className={C}>EPERM</code>,{" "}
        <code className={C}>EBUSY</code> and <code className={C}>EACCES</code>; a heartbeat that
        still cannot write is logged once as{" "}
        <code className={C}>[state] could not write …</code> and retried on the next beat
        instead of ending the process.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-3">
        If the message keeps appearing after the update, the data directory itself is not
        writable or another program holds those files. Check{" "}
        <code className={C}>icacls &quot;C:\ProgramData\easy-devops&quot;</code> and run{" "}
        <code className={C}>ezz service repair</code> as administrator. Do not delete{" "}
        <code className={C}>daemon.lock</code>, <code className={C}>jobs.owner</code> or{" "}
        <code className={C}>daemon-state.json</code> while the service is running — that is how
        two processes end up believing they own the same work.
      </p>

      <h3 id="npm-ebusy" className="text-base font-bold mt-8 mb-3 text-foreground">
        npm fails with EBUSY on better_sqlite3.node
        <span className={badgeAny}>any version</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Updating with{" "}
        <code className={C}>npm i -g easy-devops</code>, or installing a downloaded package with{" "}
        <code className={C}>npm i -g ./easy-devops-&lt;version&gt;.tgz</code>, fails with{" "}
        <code className={C}>EBUSY: resource busy or locked</code> on a path ending in{" "}
        <code className={C}>better_sqlite3.node</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> An Easy DevOps process from the old
        version is still running from the npm folder that is being replaced, and Windows keeps the
        native module file locked. Usually it is a dashboard started from the menu — its command
        line contains <code className={C}>src\dashboard\server.js</code> — or another{" "}
        <code className={C}>ezz</code> window left open.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-3">
        <strong className="text-foreground">Fix.</strong> Stop that process, then install again.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        1. Find the candidates — this lists every Node process with its command line:
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`Get-CimInstance Win32_Process -Filter "name='node.exe'" | Select ProcessId, CommandLine`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        2. Stop <strong className="text-foreground">only</strong> the Easy DevOps process whose
        CommandLine points into the global npm folder&apos;s easy-devops package — for example{" "}
        <code className={C}>...\npm\node_modules\easy-devops\src\dashboard\server.js</code> or{" "}
        <code className={C}>...\easy-devops\src\cli\index.js</code>:
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`Stop-Process -Id <ProcessId>`}</CodeBlock>
      <div className="mb-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">warning</div>
        <p className="text-muted leading-relaxed">
          Never stop PM2 apps or other node processes you do not recognise. Never stop the Windows
          service&apos;s <code className={C}>C:\ProgramData\easy-devops\runtime\node.exe</code> —
          that is the background service, which runs from its own copy and does not block npm. Use{" "}
          <code className={C}>ezz service stop</code> if you want it stopped.
        </p>
      </div>
      <p className="text-sm text-muted leading-relaxed mb-2">
        3. If npm left a half-renamed folder behind, delete the leftover{" "}
        <code className={C}>node_modules\.easy-devops-*</code> folder in the global npm folder
        (find it with <code className={C}>npm root -g</code>):
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`Get-ChildItem (npm root -g) -Filter '.easy-devops-*' -Force | Remove-Item -Recurse -Force`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        4. Run the install again: <code className={C}>npm i -g easy-devops</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Prevention.</strong> Stop the dashboard before updating
        (Easy DevOps &gt; Dashboard &gt; Stop) and close other <code className={C}>ezz</code> windows.
      </p>

      <h3 id="winsw-xml-not-found" className="text-base font-bold mt-8 mb-3 text-foreground">
        Server-mode install fails: WinSW-x64.xml not found
        <span className={badgeFixed}>fixed in 1.4.1</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> In 1.4.0 the install stops at{" "}
        <code className={C}>Registering the service</code> with{" "}
        <code className={C}>Unable to locate WinSW-x64.[xml|yml] file within executable directory</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The 1.4.0 build did not put the WinSW
        definition file next to the wrapper executable, which is exactly where the wrapper looks for it.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.1 with{" "}
        <code className={C}>npm install -g easy-devops@latest</code> or{" "}
        <code className={C}>ezz update</code>, then run <code className={C}>ezz service install</code>{" "}
        again in an Administrator PowerShell. It reuses the data already moved to{" "}
        <code className={C}>C:\ProgramData\easy-devops</code>, renames the old{" "}
        <code className={C}>WinSW-x64.exe</code>, registers, starts and verifies the service.
      </p>

      <h3 id="stray-sc-files" className="text-base font-bold mt-8 mb-3 text-foreground">
        Stray files named query, qc, stop, start or delete
        <span className={badgeFixed}>fixed in 1.4.1</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Files appear in the folder the command
        was run from — often <code className={C}>C:\Windows\System32</code> in an Administrator
        PowerShell — with the content <code className={C}>EasyDevOps</code>. The same cause made{" "}
        <code className={C}>ezz service stop</code> and <code className={C}>ezz service start</code>{" "}
        report success without touching the service.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> 1.4.0, and earlier 1.4.1 builds, called{" "}
        <code className={C}>sc</code>, which PowerShell maps to <code className={C}>Set-Content</code>:
        the query or control word was written to a file instead of sent to the service.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Delete them; they are harmless. 1.4.1 always
        calls <code className={C}>sc.exe</code>.
      </p>

      <h3 id="status-unknown" className="text-base font-bold mt-8 mb-3 text-foreground">
        Status says Running: no (unknown), or calls a restart a crash loop
        <span className={badgeFixed}>fixed in 1.4.1</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong>{" "}
        <code className={C}>ezz service status</code> prints{" "}
        <code className={C}>Running: no (unknown)</code> and{" "}
        <code className={C}>Start on boot: unknown</code> while Windows reports the service{" "}
        <code className={C}>RUNNING</code>, or it reports a crash loop after a routine restart.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> In 1.4.0 the status query went through{" "}
        <code className={C}>sc</code>, which PowerShell turns into <code className={C}>Set-Content</code>,
        so no answer came back; and every{" "}
        <code className={C}>Starting WinSW in console mode</code> line was counted as a restart.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> 1.4.1 asks Windows with{" "}
        <code className={C}>sc.exe</code> and counts only real service-mode process starts — three
        unclean restarts in ten minutes is a crash loop. Update, then run{" "}
        <code className={C}>ezz service status</code> again.
      </p>

      <h3 id="uac-unknown-publisher" className="text-base font-bold mt-8 mb-3 text-foreground">
        A UAC prompt says Unknown publisher
        <span className={badgeAny}>any version</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> A UAC prompt for{" "}
        <code className={C}>EasyDevOps.exe</code> shows <code className={C}>Unknown publisher</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> <code className={C}>EasyDevOps.exe</code>{" "}
        is WinSW, the open-source service wrapper, v2.12.0, downloaded from its GitHub release and
        verified by SHA-256 before use. It is not code-signed, so Windows cannot show a publisher.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> 1.4.1 checks elevation first and stops with{" "}
        <code className={C}>Open PowerShell with Run as administrator and run the command again</code>{" "}
        before copying or migrating anything, so in an elevated terminal no prompt appears. Open an
        Administrator PowerShell and run the install there. 1.4.3 replaces that stop with the relaunch
        prompt in the entry below.
      </p>

      <h3 id="relaunch-as-administrator" className="text-base font-bold mt-8 mb-3 text-foreground">
        The command says This needs administrator rights
        <span className={badge143}>new in 1.4.3</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> From a normal PowerShell,{" "}
        <code className={C}>ezz service install</code> in Server mode,{" "}
        <code className={C}>ezz service uninstall</code>, <code className={C}>ezz service repair</code>,{" "}
        <code className={C}>ezz update</code>, <code className={C}>ezz runtime update</code> or{" "}
        <code className={C}>ezz uninstall --purge</code> stops at{" "}
        <code className={C}>This needs administrator rights. Relaunch as administrator? (Y/n)</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Those commands replace the service&apos;s
        files — the wrapper under <code className={C}>C:\ProgramData\easy-devops\bin</code> and the
        pinned runtime under <code className={C}>C:\ProgramData\easy-devops\runtime</code> — which only
        an administrator may write. 1.4.3 checks elevation before the first change, so a refused
        prompt cannot leave the service half-replaced.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">What happens.</strong>{" "}
        <code className={C}>Y</code>, the default, opens a new elevated PowerShell window through a
        single UAC prompt — no password — and runs the same command with the same arguments there.
        That window prints its own output and stays open at the end; the window you started from says
        it handed off and changes nothing. <code className={C}>N</code> prints the exact command and
        changes nothing.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">In a script or CI.</strong> With no terminal to ask,
        nothing is relaunched: the command is printed and the exit code is 3, which tells a missing
        elevation from a command that ran and failed.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Commands that never ask.</strong>{" "}
        <code className={C}>ezz service status</code>,{" "}
        <code className={C}>ezz service start|stop|restart</code> and the other CLI commands run as the
        account that installed the service — see{" "}
        <a href="/docs/service#administrator-rights" className="text-primary hover:underline">
          Administrator rights in Server mode
        </a>.
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`PS C:\\> ezz service install
This needs administrator rights. Relaunch as administrator? (Y/n)

# Y   -> one UAC prompt, then the same command in an elevated window
# N   -> the command is printed, nothing changes
# no terminal (script, CI) -> the command is printed, exit code 3`}</CodeBlock>

      <h3 id="service-access-denied" className="text-base font-bold mt-8 mb-3 text-foreground">
        ezz service start, stop or restart fails with Access is denied
        <span className={badge143}>fixed in 1.4.3</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> From a normal PowerShell,{" "}
        <code className={C}>ezz service start</code>, <code className={C}>ezz service stop</code> or{" "}
        <code className={C}>ezz service restart</code> fails with{" "}
        <code className={C}>Access is denied</code>, while the same command succeeds in an
        Administrator PowerShell and the service is installed and running.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Before 1.4.3 the service belonged to
        administrators only, so only an elevated terminal could send it a start or stop.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Install and repair now grant the account that
        ran them — matched by SID, not by name — start, stop and query on{" "}
        <code className={C}>EasyDevOps</code>, and nothing else: that account cannot change the
        service&apos;s configuration and cannot delete it, and the right is never given to{" "}
        <code className={C}>Users</code> or <code className={C}>Everyone</code>. An install made
        before 1.4.3 gets it by running <code className={C}>ezz service repair</code> once as
        administrator; <code className={C}>ezz service status</code> then shows it on its{" "}
        <code className={C}>Without admin</code> line.
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`# once, in an Administrator PowerShell
ezz service repair

# then, from a normal PowerShell
ezz service status    # Without admin: start, stop, query
ezz service stop`}</CodeBlock>

      <h3 id="service-uninstall-hang" className="text-base font-bold mt-8 mb-3 text-foreground">
        Windows Server uninstall stalls while removing permissions
        <span className={badge145}>fixed in 1.4.5</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong>{" "}
        <code className={C}>ezz service uninstall</code> remains at{" "}
        <code className={C}>Removing the service account grants…</code> or{" "}
        <code className={C}>Removing service-account permissions…</code> for either data choice.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Versions before 1.4.5 started one
        permissions command for every object in the data directory, and the move path also copied the
        large runtime and wrapper folders. A large tree could leave the uninstall spinner running for
        a very long time.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Stop the stalled command with{" "}
        <kbd>Ctrl+C</kbd>, update to 1.4.5, and run <code className={C}>ezz service uninstall</code>{" "}
        again from an Administrator PowerShell. The operation now names each stage, limits each one to
        five minutes, and returns a nonzero error naming the stage when the limit is reached.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Data behavior.</strong> Keeping data performs no copy or
        move. Moving data copies and verifies user files only, excludes{" "}
        <code className={C}>runtime</code>, <code className={C}>runtime.prev</code>, and{" "}
        <code className={C}>bin</code>, and keeps a backup. A copy, verification, activation, or
        deadline failure restores the live source before the database is reopened. If Windows blocks
        a rollback, the error names both paths.
      </p>

      <h3 id="service-wrapper-eperm" className="text-base font-bold mt-8 mb-3 text-foreground">
        Service repair or status fails with EPERM beside EasyDevOps.exe
        <span className={badge147}>fixed in 1.4.7</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> In Windows Server mode,{" "}
        <code className={C}>ezz service repair</code> reports{" "}
        <code className={C}>EPERM: operation not permitted</code> for{" "}
        <code className={C}>C:\ProgramData\easy-devops\bin\EasyDevOps.exe</code>, or{" "}
        <code className={C}>ezz service status</code> reports <code className={C}>spawn EPERM</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Two different faults produce this, and{" "}
        <code className={C}>icacls</code> tells them apart. Before 1.4.5, repair could try to
        inspect or replace the wrapper while Windows denied access and end with the service
        stopped. On 1.4.4–1.4.6 a repair or update could leave the files under{" "}
        <code className={C}>bin</code> and <code className={C}>runtime</code> with an access list
        that has no entries at all — run{" "}
        <code className={C}>icacls "C:\ProgramData\easy-devops\bin\EasyDevOps.exe"</code> and look
        for empty output. That is the lock-out described in the entry above.
      </p>
      <p className="text-sm leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.7, open PowerShell as
        Administrator, and run <code className={C}>ezz service recover</code> (then{" "}
        <code className={C}>ezz service status</code>). Recovery repairs the code-tree permissions
        and verifies them before it runs the normal repair; if{" "}
        <code className={C}>icacls</code> shows empty DACLs and <code className={C}>ezz</code>{" "}
        cannot run at all, use the manual steps in{" "}
        <a href="#service-stopped-after-update-1-4-4" className="text-primary hover:underline">
          the 1.4.4–1.4.6 recovery entry
        </a>
        .
      </p>

      <h3 id="readonly-database" className="text-base font-bold mt-8 mb-3 text-foreground">
        SqliteError: attempt to write a readonly database
        <span className={badge143}>fixed in 1.4.3</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> In Server mode, a command that writes
        fails from a normal PowerShell with{" "}
        <code className={C}>SqliteError: attempt to write a readonly database</code> —{" "}
        <code className={C}>ezz hub status</code>, a domain change, or any other CLI command.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The database lives in{" "}
        <code className={C}>C:\ProgramData\easy-devops</code>, which before 1.4.3 only administrators
        and the service account could write. Your account opened it read-only.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> 1.4.3 grants the installing account Modify
        on <code className={C}>C:\ProgramData\easy-devops</code>, so hub status, domain changes and the
        other CLI commands work from a normal PowerShell. On an install from before 1.4.3, run{" "}
        <code className={C}>ezz service repair</code> once as administrator. A 1.4.3 CLI names{" "}
        <code className={C}>ezz service repair</code> in the message instead of printing a stack trace.
      </p>
      <div className="mb-8 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">note</div>
        <p className="text-muted leading-relaxed">
          The data directory is the only part that is shared.{" "}
          <code className={C}>C:\ProgramData\easy-devops\runtime</code> and{" "}
          <code className={C}>...\bin</code> stay administrator-only on purpose — replacing{" "}
          <code className={C}>node.exe</code> would run code as the service account — and they no
          longer inherit the data directory&apos;s permissions, so this grant does not reach them.
        </p>
      </div>

      <h3 id="update-needs-administrator" className="text-base font-bold mt-8 mb-3 text-foreground">
        Settings &gt; Update says to use an Administrator PowerShell
        <span className={badge143}>new in 1.4.3</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> In Server mode,{" "}
        <strong className="text-foreground">Settings &gt; Update</strong> does not start an update when
        the dashboard was not started elevated. It says that updating needs{" "}
        <code className={C}>ezz update</code> from an Administrator PowerShell, with a copy button.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> An update replaces the wrapper and the
        pinned runtime, which only an administrator may write, and a dashboard cannot raise UAC for
        you.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Copy the command and run it in an
        Administrator PowerShell. From a normal PowerShell, <code className={C}>ezz update</code>{" "}
        offers the relaunch prompt described above and does the same after one UAC consent.
      </p>

      <h3 id="slow-first-start" className="text-base font-bold mt-8 mb-3 text-foreground">
        The first start looks stuck
        <span className={badgeAny}>any version</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The install waits, then reports{" "}
        <code className={C}>started, still initialising</code> while the service is already{" "}
        <code className={C}>RUNNING</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The first start of the copied{" "}
        <code className={C}>node.exe</code> can take tens of seconds because Windows Defender scans
        it. The install waits about 45 s for the daemon to report in.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Check again a minute later with{" "}
        <code className={C}>ezz service status</code>. Nothing needs reinstalling.
      </p>

      <h3 id="repair-while-running" className="text-base font-bold mt-8 mb-3 text-foreground">
        Repair fails while the service is running
        <span className={badgeFixed}>fixed in 1.4.1</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> In 1.4.0,{" "}
        <code className={C}>ezz service repair</code> fails with{" "}
        <code className={C}>EBUSY ... runtime\node.exe</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Windows locks a running executable, so
        the runtime copy cannot be replaced underneath it.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> 1.4.1 stops the service, refreshes the
        runtime copy, starts it again and restores the previous copy if the new one does not start.
        Update, then run <code className={C}>ezz service repair</code>.
      </p>

      <h3 id="install-stopped-halfway" className="text-base font-bold mt-8 mb-3 text-foreground">
        An install that stopped half way
        <span className={badgeAny}>any version</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The install ended in the middle — a
        network drop, a refused elevation prompt, or a terminal that was closed.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The step never finished, so the service
        may be partly registered and the data partly moved.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Run <code className={C}>ezz service install</code>{" "}
        again; it resumes. Server mode and the migrated data are kept, and any half-registered service
        is removed and registered again.
      </p>

      <h3 id="original-data" className="text-base font-bold mt-8 mb-3 text-foreground">
        Where the original data went
        <span className={badgeAny}>any version</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> After moving to Server mode,{" "}
        <code className={C}>%APPDATA%\easy-devops</code> is no longer where it was and you need the
        old copy, or you want Personal mode back.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The migration renames the old data
        directory out of the way. Normally it is{" "}
        <code className={C}>%APPDATA%\easy-devops.backup-&lt;date-time&gt;</code>; if Windows could not
        rename it, it was left at <code className={C}>%APPDATA%\easy-devops</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> The install prints the path, and nothing is
        deleted. To move the data back to <code className={C}>%APPDATA%</code>, run{" "}
        <code className={C}>ezz service uninstall</code> and choose to move the data back — the
        default keeps <code className={C}>C:\ProgramData\easy-devops</code>. Personal mode needs the
        data back in <code className={C}>%APPDATA%</code> first.
      </p>

      <h3 id="backup-at-null" className="text-base font-bold mt-8 mb-3 text-foreground">
        The install prints migrated; backup at null
        <span className={badgeFixed}>fixed in 1.4.1</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> During the move to Server mode, the
        install says <code className={C}>migrated; backup at null</code> instead of naming a backup
        directory.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The install process still had the
        database open, so Windows refused to rename the original to its backup name. The original was
        always kept — the message simply did not say where.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Nothing was lost: the data is at{" "}
        <code className={C}>%APPDATA%\easy-devops</code>, or at the path the entry above describes.
        1.4.1 closes the database for the move and prints the real backup path, or where the
        original was left.
      </p>

      <h3 id="hub-state-not-reported" className="text-base font-bold mt-8 mb-3 text-foreground">
        Hub says the agent state is not reported yet
        <span className={badgeFixed}>fixed in 1.4.1</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong>{" "}
        <code className={C}>ezz hub status</code> or <code className={C}>ezz hub connect</code> says
        the agent state is <code className={C}>not reported by the background service yet</code>,
        while the Hub shows the server online.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> In 1.4.0 the CLI could not read the
        service&apos;s named pipe, which belongs to{" "}
        <code className={C}>NT SERVICE\EasyDevOps</code>. The connection itself is fine — only the
        report is missing.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> 1.4.1 also reads the state the service
        writes to its data directory. If it still says so, check that the service is running and read{" "}
        <code className={C}>EasyDevOps.out.log</code>.
      </p>

      <h3 id="hub-service-pm2-1-4-8" className="text-base font-bold mt-8 mb-3 text-foreground">
        The Hub says the service or PM2 is not installed while the dashboard shows it
        <span className={badgeFixed}>fixed in 1.4.9</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> A Windows Server in Server mode, service
        RUNNING as <code className={C}>NT SERVICE\EasyDevOps</code>. The local dashboard (running as
        the administrator) shows the truth on its Processes page:{" "}
        <code className={C}>Installed Yes</code>, mode Windows service (WinSW,{" "}
        <code className={C}>NT SERVICE\EasyDevOps</code>), <code className={C}>Starts At boot</code>,
        data directory <code className={C}>C:\ProgramData\easy-devops</code>, and{" "}
        <code className={C}>Your PM2 apps: 14 apps</code>. The Hub, for the same server, shows{" "}
        <code className={C}>Installed: No</code>, <code className={C}>Starts: Not set up</code>,{" "}
        <code className={C}>PM2: not installed</code>, the warning{" "}
        <em>Easy DevOps is not running as a background service here… Run ezz service install</em>, and{" "}
        <code className={C}>Waiting for the process list…</code> for ever.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The 1.4.8 agent computed both answers from
        inside the service account. Nothing in the daemon ran the live service-registration check the
        dashboard runs, so &quot;not measured yet&quot; was reported as &quot;not registered&quot; —
        and <code className={C}>installed: false</code> is also what produced STARTS &quot;Not set
        up&quot; and that warning. PM2 was looked up as the service account: its{" "}
        <code className={C}>where.exe pm2</code> finds nothing because the npm global prefix is
        per-user, and its <code className={C}>PM2_HOME</code> is the service profile, not{" "}
        <code className={C}>C:\Users\admin\.pm2</code>. A <code className={C}>pm2</code> run there
        could even start a second daemon, so the agent reported &quot;not installed&quot; and pushed
        an empty process list with nothing to explain it.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fixed in 1.4.9.</strong> The service now reports from the
        inside: it holds the daemon lock and the service manager started it, so it reports{" "}
        <code className={C}>installed: true</code>, Windows service mode, <code className={C}>starts
        at boot</code>, the account it runs as, its version and its data directory. When the live
        registration check has not run, the WinSW wrapper and definition in{" "}
        <code className={C}>C:\ProgramData</code> answer, and an unreadable file is unknown — never{" "}
        <code className={C}>false</code>. PM2 now travels as its own record on every push{" "}
        (<code className={C}>state</code>, <code className={C}>reason</code>,{" "}
        <code className={C}>message</code>, <code className={C}>fix</code>,{" "}
        <code className={C}>user</code>), the process list is sent every cycle, and an empty list
        always carries a reason. So the Hub shows <code className={C}>Installed: Yes</code>,{" "}
        <code className={C}>Starts: at boot</code> and{" "}
        <code className={C}>PM2 runs under the user admin; the Easy DevOps service
        (&lt;live account&gt;) cannot see it.</code> Without the opt-in operator helper, process
        actions and Hub deploys are refused with that reason before anything is spawned or written;
        with the helper installed and usable they work through it. A missing field still means
        unknown, never <code className={C}>false</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">What to do on 1.4.8.</strong> Update the server:{" "}
        <code className={C}>ezz update</code> in an Administrator PowerShell (a Server-mode update
        needs it), or <code className={C}>npm i -g easy-devops@1.4.9</code> followed by{" "}
        <code className={C}>ezz service repair</code>. Then run{" "}
        <code className={C}>ezz service repair</code> once in an Administrator PowerShell signed in
        as the user who runs PM2, so the Hub can name that user. Until the Hub itself is updated to
        read the 1.4.9 fields it may still show its old labels (<code className={C}>No</code>,{" "}
        <code className={C}>Not set up</code>, <code className={C}>not installed</code>) while the
        server already sends the correct ones; the local dashboard is authoritative meanwhile.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        Nothing is broken in the installation itself: do not reinstall the service, move the data or
        create a PM2 home under <code className={C}>C:\ProgramData</code>. The supported model is on{" "}
        <a href="/docs/pm2-windows-server" className="text-primary hover:underline">
          PM2 on Windows Server
        </a>
        .
      </p>

      <h3 id="nginx-challenge-not-routed" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;this server&apos;s nginx answered but does not route the challenge&quot;
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Issuing or renewing a certificate over HTTP-01 stops in
        preflight with{" "}
        <code className={C}>
          this server&apos;s nginx answered but does not route the challenge for &lt;domain&gt; (config: &lt;file&gt;,
          reason: &lt;reason&gt;)
        </code>
        . The reason is one of <em>no challenge location</em>, <em>hand-edited</em>,{" "}
        <em>redirect or return before locations</em> or <em>no server block for this name</em>. The config line names
        the nginx file that answered, or <code className={C}>none: the default server answered</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Your nginx answered on port 80 (or on port 443 after a
        redirect), so DNS and ports are fine. The server block that matched does not send{" "}
        <code className={C}>/.well-known/acme-challenge/</code> to the local challenge listener: the location is
        missing, the file was edited by hand, a <code className={C}>return</code> or redirect runs before the
        locations, or no server block exists for the name yet.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Use the one-click fix:
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-3">
        <li>Dashboard: SSL page, on the failed attempt — press the fix button, review the diff, confirm.</li>
        <li>
          CLI: <code className={C}>ezz ssl issue &lt;domain&gt;</code> or{" "}
          <code className={C}>ezz ssl renew &lt;domain&gt;</code> prints the diff and asks whether to apply it;{" "}
          <code className={C}>--yes</code> applies it without asking.
        </li>
        <li>
          Hub: <code className={C}>hub:manageSSL {"{"} action: &quot;fixChallenge&quot;, domain, confirm {"}"}</code>.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-2">
        The fix backs the file up first, then either regenerates a managed config or inserts only the challenge
        location into a hand-edited one, tests with <code className={C}>nginx -t</code> and reloads. On failure it
        restores the previous bytes and reloads again. Then retry the issue or renewal. If the reason is{" "}
        <em>redirect or return before locations</em>, remove or move that directive in the file by hand first.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        If there is no certificate request involved and you only want the challenge location added, API:{" "}
        <code className={C}>POST /api/ssl/fix-challenge/:domain</code>.
      </p>

      <h3 id="redirect-not-reaching-challenge" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;a redirect sends Let&apos;s Encrypt to https://… and that does not reach this server&apos;s challenge&quot;
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Preflight reports{" "}
        <code className={C}>
          a redirect sends Let&apos;s Encrypt to https://&lt;domain&gt;, and that does not reach this server&apos;s
          challenge (HTTP &lt;status&gt;)
        </code>
        .
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The public HTTP request redirects to HTTPS, and this
        server&apos;s own port 443 does answer the challenge when asked directly. Something between the public
        name and this server — DNS, a CDN, a proxy, Cloudflare&apos;s proxy setting — is serving the HTTPS request
        or sending it somewhere else, so the token never arrives here.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Check what serves{" "}
        <code className={C}>https://&lt;domain&gt;</code> publicly: point the DNS A/AAAA record at this server,
        check the CDN or proxy origin setting, or turn off the HTTPS redirect for{" "}
        <code className={C}>/.well-known/acme-challenge/</code>. If the older message{" "}
        <code className={C}>
          Cloudflare &apos;Always Use HTTPS&apos; or a redirect sends Let&apos;s Encrypt to https for &lt;domain&gt;
        </code>{" "}
        appears, there is no domain server block yet (a first issuance): turn off Cloudflare &quot;Always Use
        HTTPS&quot; (or the port-80 redirect) for that domain until the first certificate exists.
      </p>

      <h3 id="automatic-renewal-no-stop" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;automatic renewal does not stop nginx&quot;
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Automatic renewal fails with{" "}
        <code className={C}>
          automatic renewal does not stop nginx; renew by hand (SSL page → Renew, confirm the brief stop) or fix:
          &lt;fix&gt;
        </code>
        . The dashboard shows a failing-renewal banner and <code className={C}>ezz ssl list</code> marks the
        certificate <code className={C}>FAILING</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Automatic renewal never stops nginx. It uses proxy mode
        whenever nginx is running, whatever <code className={C}>sslChallengeMode</code> says, and it never falls
        back to standalone. The preflight failed — usually the challenge location is missing on port 80 or 443, or
        a redirect or Cloudflare setting blocks it. <code className={C}>nginx</code> was not stopped and no
        certificate was issued.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Follow the fix named after{" "}
        <code className={C}>fix:</code> in the message. For a missing challenge location use the one-click fix
        above, then wait for the next run or renew manually. If you must renew right now and proxy mode cannot
        work, renew by hand from the SSL page → Renew and confirm the brief nginx stop (CLI:{" "}
        <code className={C}>--allow-stop</code>). If nginx is not running, standalone is allowed automatically.
      </p>

      <h3 id="needs-stop-confirmation" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;needs_stop_confirmation&quot; / &quot;Stop nginx for a few seconds?&quot;
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Issuing or renewing a certificate by hand returns{" "}
        <code className={C}>409 needs_stop_confirmation</code> with{" "}
        <code className={C}>Standalone mode stops nginx for a few seconds to answer the ACME HTTP-01 challenge for
        &lt;domain&gt;.</code> The CLI asks <code className={C}>Stop nginx for a few seconds?</code> and the API
        reports <code className={C}>needs_stop_confirmation</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Proxy mode cannot answer the challenge (for example
        nginx is running but the domain config has no usable challenge location), so the only route is standalone:
        nginx must stop briefly. Easy DevOps never stops nginx without an explicit yes for that one action.{" "}
        <code className={C}>--yes</code> does not answer this question.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> In the dashboard confirm the prompt on the SSL page; in
        the CLI answer Yes at the prompt or pass <code className={C}>--allow-stop</code> with{" "}
        <code className={C}>ezz ssl issue|renew</code>; from the API or Hub send{" "}
        <code className={C}>allowStop: true</code> (exact boolean) after you have confirmed. Answer No and nginx is
        not touched. Better still, use the one-click challenge fix so proxy mode works and no stop is needed.
      </p>

      <h3 id="operator-folder-access-failed" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;Operator folder access: failed&quot;
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server, <code className={C}>ezz service
        status</code> prints <code className={C}>Operator folder access: failed — &lt;reason&gt;</code>, or the
        post-update step printed a warning that your account could not be given access to the nginx or SSL folder.
        A non-elevated dashboard cannot write those folders.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The grant step changes the folder&apos;s own access
        list with <code className={C}>icacls</code>, saves it first, grants your account inherited Modify, reads it
        back and restores the previous list if anything is wrong. The failure can be a folder that does not exist
        yet, a folder outside the allowed paths, a missing operator record, or Windows refusing the change. The
        service still starts and keeps working; only your non-elevated account is affected.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> From an Administrator PowerShell, signed in as the
        account that runs Easy DevOps:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`ezz service status       # shows the failed folder and the reason
ezz service repair       # re-applies the data, folder and key permissions
ezz service status       # Operator folder access: ok`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        If repair still fails, read the reason on the line: fix the path in Settings (<code className={C}>nginxDir</code>{" "}
        and <code className={C}>sslDir</code> must be real absolute folders, not a drive root), then run repair
        again. Certificate keys get the same treatment on repair and renewal: SYSTEM, Administrators, the service
        account and your account.
      </p>

      <h3 id="dashboard-elevation-required" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;This dashboard cannot write …&quot; / elevation required
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> An nginx, SSL or domain action in the dashboard
        answers <code className={C}>403 elevation_required</code> with a message such as{" "}
        <code className={C}>This process cannot write to the nginx or SSL folder.</code> or{" "}
        <code className={C}>EACCES: permission denied</code>, and a banner shows the exact command and shell.
        From the CLI the same folder check prints the fix and offers{" "}
        <code className={C}>Relaunch as administrator?</code> in a terminal.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The process running the dashboard or the command cannot
        read and write the configured nginx and SSL folders. A web server cannot raise a UAC or sudo prompt, so
        the dashboard never elevates and never asks for a password; it gives you the command instead.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> On Windows Server run the command it names from an
        Administrator PowerShell once — <code className={C}>ezz service repair</code> (or run{" "}
        <code className={C}>ezz --dash</code> from an Administrator PowerShell for this session). The banner
        prints: <code className={C}>Run the same command from an Administrator PowerShell (ezz --dash), or once:
        ezz service repair from an Administrator PowerShell, which gives your account access.</code> On Linux run
        it with <code className={C}>sudo</code>, or set up <code className={C}>Settings → Linux Permissions</code>{" "}
        once so the folders belong to your account. In a script nothing is relaunched: with the Windows Server fix
        printed the exit code is 1 (<code className={C}>--yes</code> does not skip the check); for service
        commands that need an administrator the exit code is 3.
      </p>

      <h3 id="hand-edited-config" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;was edited by hand&quot; / hand_edited
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Saving a domain, deleting an in-use certificate or
        renewing stops with <code className={C}>hand_edited</code> and a message that the nginx config{" "}
        <code className={C}>was edited by hand</code>. The domain form marks the file; the API answers{" "}
        <code className={C}>409 hand_edited</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Easy DevOps stamps each generated domain config with a
        managed header and a hash of its body. A file without that header, or whose body changed, is treated as
        hand-edited. Easy DevOps will not silently replace your edits. A refused save writes nothing and takes no
        backup.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Keep your manual edits and change the file by hand, or
        let Easy DevOps replace it with the generated config and keep your version as a backup first: answer the
        domain form&apos;s overwrite prompt, call the API with <code className={C}>overwrite: true</code>, or run{" "}
        <code className={C}>ezz domains edit &lt;domain&gt; --overwrite</code>.{" "}
        <code className={C}>--yes</code> does not imply overwrite. For a certificate deletion that is refused
        because a config was edited by hand, edit that file by hand or restore a managed version, then delete the
        certificate again. To keep your edits while adding the ACME challenge location, use the one-click fix —
        it inserts only the location.
      </p>

      <h3 id="reject-unknown-conflict" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;default_server_conflict&quot; / distribution default confirmation / needs_root
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Turning on &quot;Reject unknown domains&quot; fails
        with one of:
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-3">
        <li>
          <code className={C}>409 default_server_conflict</code> — another file already has a{" "}
          <code className={C}>default_server</code> on port 80 or 443. The message lists the conflicting files.
        </li>
        <li>
          <code className={C}>409 needs_confirmation</code> — the only conflict is the distribution default site{" "}
          <code className={C}>sites-enabled/default</code> (or <code className={C}>000-default</code>).
        </li>
        <li>
          <code className={C}>403 needs_root</code> (Linux) or <code className={C}>needs_permission</code>{" "}
          (Windows) — the process cannot write the nginx files.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> nginx allows only one default server per port. Easy
        DevOps will not add a second one and will not delete a distribution file behind your back.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> For a conflict in your own config, remove the extra{" "}
        <code className={C}>default_server</code> from the listed file and try again. For the distribution default
        site, confirm it: answer Yes in the dashboard, add{" "}
        <code className={C}>--disable-distro-default</code> in the CLI (<code className={C}>--yes</code> does not
        imply it), or send <code className={C}>confirmDisableDistroDefault: true</code> to the API. Easy DevOps
        backs it up and disables it — a symlink is removed with its target kept, a regular file is moved — and
        never deletes it. For <code className={C}>needs_root</code> or <code className={C}>needs_permission</code>,
        run the command with <code className={C}>sudo</code> (Linux) or from an Administrator PowerShell (Windows).
      </p>

      <h3 id="cert-in-use" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;cert_in_use&quot; / &quot;replacement_mismatch&quot;
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Deleting a certificate fails with{" "}
        <code className={C}>cert_in_use</code> and lists the domains and config files that use it, or with{" "}
        <code className={C}>replacement_mismatch</code> and lists the names the replacement does not cover.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> At least one enabled domain or nginx config still
        points at the certificate. Deleting it would leave nginx pointing at missing files. The refusal gives you
        three choices: <em>renew</em>, <em>replace</em> or <em>remove-https</em>. A replacement certificate must
        exist, be usable and cover every affected domain name, otherwise it is refused before anything changes.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Choose one:
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-8">
        <li>Renew the certificate and keep serving it.</li>
        <li>
          Replace it: pick another existing certificate that covers every affected name. CLI:{" "}
          <code className={C}>ezz ssl delete &lt;domain&gt; --in-use=replace --replacement &lt;certificate&gt;</code>;
          API: <code className={C}>inUse: &quot;replace&quot;, replacement: &quot;&lt;certificate&gt;&quot;</code>.
        </li>
        <li>
          Remove HTTPS from those domains, then delete: CLI{" "}
          <code className={C}>ezz ssl delete &lt;domain&gt; --in-use=remove-https</code>; API{" "}
          <code className={C}>inUse: &quot;remove-https&quot;</code>.
        </li>
      </ul>
      <p className="text-sm text-muted leading-relaxed mb-8">
        Replace and remove-https back up the configs and domain record, change them, regenerate, test with{" "}
        <code className={C}>nginx -t</code> and reload before deleting the certificate. If the test fails,
        everything is restored byte for byte, nginx is reloaded again, and the certificate is kept. If the test
        passes but the reload fails, the tested change stays pending (&quot;Saved changes not applied
        yet&quot;) and the certificate is kept. A config edited by hand refuses with{" "}
        <code className={C}>hand_edited</code> — edit it by hand or restore a managed version first.
      </p>

      <h3 id="backup-not-verified" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;The backup … did not verify&quot;
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> A config save, restore, challenge fix, reject-unknown
        change or certificate deletion stops with{" "}
        <code className={C}>The backup of &lt;file&gt; did not verify; nothing was changed.</code> or the
        certificate variant <code className={C}>The backup of &lt;file&gt; did not verify.</code>
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Before changing any nginx file, Easy DevOps copies it to{" "}
        <code className={C}>&lt;dataDir&gt;/nginx-backups/</code> and reads the copy back and hashes it. Before
        deleting a certificate it copies its folder to{" "}
        <code className={C}>&lt;dataDir&gt;/cert-backups/&lt;domain&gt;/&lt;stamp&gt;/</code> and hashes every
        file. If a copy does not match, it stops before touching the original. That is usually a full disk, a
        permission problem on the data directory, or a virus scanner holding the file.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Nothing was changed, so the site and certificate are
        intact. Check free space on the data directory volume, make sure Easy DevOps can write{" "}
        <code className={C}>&lt;dataDir&gt;/nginx-backups/</code> and{" "}
        <code className={C}>&lt;dataDir&gt;/cert-backups/</code> (on Windows Server run{" "}
        <code className={C}>ezz service repair</code> from an Administrator PowerShell if your account lost
        access), then try the action again.
      </p>

      <h3 id="config-upgrade-failed" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;[nginx] config upgrade: failed&quot;
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The daemon log has{" "}
        <code className={C}>[nginx] config upgrade: failed - &lt;reason&gt;</code> instead of{" "}
        <code className={C}>done - regenerated N, hand-edited left alone M</code>, or{" "}
        <code className={C}>[nginx] catch-all upgrade: failed - &lt;reason&gt;</code> instead of{" "}
        <code className={C}>[nginx] catch-all upgrade: done</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The first time the daemon starts after
        upgrading to a new package version it updates managed domain configs once to add the ACME
        challenge location on port 443, and regenerates an enabled catch-all once so its port 80 and
        443 blocks include <code className={C}>/.well-known/acme-challenge/</code>. Each step backs every
        file up first, writes them, runs one <code className={C}>nginx -t</code> and reloads. If the
        test fails it restores every file byte for byte and reloads nothing; a passed test with a
        failed reload keeps the tested file and marks it pending. A failure means nginx rejected the
        regenerated config or the files could not be written; the previous files are back and the
        upgrade will try again at the next daemon start.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Read the reason on the line — it is
        nginx&apos;s own error. Fix the nginx problem it names (often an unrelated broken config or a
        missing certificate file), check permissions on the nginx folder (on Windows Server run{" "}
        <code className={C}>ezz service repair</code> from an Administrator PowerShell), then restart
        the service with <code className={C}>ezz service restart</code>. Hand-edited configs are never
        touched: if they are counted under <em>hand-edited left alone</em>, add the challenge location
        with the one-click fix.
      </p>

      <h3 id="pm2-boot-restore" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;[pm2] boot restore: …&quot; in the daemon log
        <span className={badge1410}>new in 1.4.10</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The daemon log shows one line at start:{" "}
        <code className={C}>[pm2] boot restore: resurrected - pm2 resurrect succeeded</code> or{" "}
        <code className={C}>[pm2] boot restore: skipped - &lt;reason&gt;</code>. The reasons are{" "}
        <code className={C}>already running</code>, <code className={C}>pm2 not installed</code>,{" "}
        <code className={C}>no dump</code>, <code className={C}>pm2-startup handles boot</code>,{" "}
        <code className={C}>service_account</code>, <code className={C}>test mode</code>,{" "}
        <code className={C}>resurrect failed: &lt;detail&gt;</code> or a timeout. On Windows Server with
        the operator helper installed, the helper log has{" "}
        <code className={C}>[operator-helper] boot restore: N of M apps online</code>,{" "}
        <code className={C}>[operator-helper] boot restore: resurrected</code> or{" "}
        <code className={C}>[operator-helper] boot restore: skipped because &lt;reason&gt;</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> On Linux and Windows Personal the daemon tries once on
        its first start after a server reboot to restore the saved PM2 app list when PM2 is installed, its
        daemon is not running and <code className={C}>dump.pm2</code> exists and is not empty, then verifies the
        online apps in the background (one retry after 30 s). On Windows Server the installed operator helper
        does the same on its first start after the OS boot, running{" "}
        <code className={C}>pm2 resurrect</code> in the operator&apos;s PM2 home and verifying with{" "}
        <code className={C}>pm2 jlist</code>; it does not run <code className={C}>pm2 save</code> at boot.
        Later restarts never restore, so apps you stopped stay stopped. It can be turned off in Settings → General or with{" "}
        <code className={C}>ezz processes boot-restore off</code>. It never starts a PM2 daemon to read status
        and never throws. Without the operator helper Windows Server still skips with{" "}
        <code className={C}>service_account</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> <em>resurrected</em> is good. <em>skipped - no dump</em>:
        run <code className={C}>pm2 save</code> as the account that owns PM2. <em>pm2 not installed</em>: run{" "}
        <code className={C}>npm i -g pm2</code>. <em>pm2-startup handles boot</em>: PM2&apos;s own systemd unit is
        enabled, so Easy DevOps leaves it alone. <em>service_account</em> on Windows Server: install the
        operator helper (<code className={C}>ezz operator install</code>, Administrator PowerShell) to enable
        boot restore there. <em>resurrect failed</em>: read the detail and run{" "}
        <code className={C}>pm2 resurrect</code> as that account to see the full output; check{" "}
        <code className={C}>dump.pm2</code> in that account&apos;s <code className={C}>PM2_HOME</code>. If boot
        restore is turned off, turn it on in Settings → General or with{" "}
        <code className={C}>ezz processes boot-restore on</code>.
      </p>

      <h3 id="updating-windows-ebusy" className="text-base font-bold mt-8 mb-3 text-foreground">
        Updating on Windows fails with EBUSY
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> <code className={C}>ezz update</code> or
        Settings → Update on Windows fails at the npm step with{" "}
        <code className={C}>EBUSY: resource busy or locked</code> on a path such as{" "}
        <code className={C}>...\npm\node_modules\easy-devops</code>. The failure reports{" "}
        <code className={C}>Nothing changed: easy-devops@&lt;from&gt; is intact.</code> and lists
        blocking processes; the PM2 God Daemon may appear because its working directory is the npm
        package folder.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Windows locks files in the folder npm has
        to replace. The usual holders are the PM2 daemon (its process working directory, executable
        or a loaded module is inside the package folder) or a lingering{" "}
        <code className={C}>ezz</code> / dashboard process started from the installed copy. Easy
        DevOps now detects holders by PID, name, command line, working directory and loaded modules
        and logs each one with its fix before npm runs; it <strong className="text-foreground">never
        kills a process</strong>. The detached update worker already waits for the window that
        started the update to exit, so a normal update no longer blocks itself.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Close what holds the package folder, then
        install again. The old version is intact and nothing changed:
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`# 1. If the PM2 God Daemon holds the package folder (apps restart for a few seconds)
cd C:\
pm2 save
pm2 update

# 2. Close any lingering ezz or dashboard window the failure listed

# 3. Install the same version again
npm install -g easy-devops@<version>

# 4. Only if the service is not running
ezz service repair`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        The failure record is in <code className={C}>update-status.json</code> and the full output in{" "}
        <code className={C}>&lt;dataDir&gt;/logs/update.log</code>. The next{" "}
        <code className={C}>ezz</code> start prints a one-time summary of the finished run. For the
        older native-module variant (<code className={C}>better_sqlite3.node</code>) see{" "}
        <a href="#npm-ebusy" className="text-primary hover:underline">npm fails with EBUSY on
        better_sqlite3.node</a>.
      </p>

      <h3 id="nginx-access-denied" className="text-base font-bold mt-8 mb-3 text-foreground">
        nginx reload failed: Access is denied
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server a reload fails with{" "}
        <code className={C}>OpenEvent(...) failed (5: Access is denied)</code> or{" "}
        <code className={C}>Access is denied</code>. The message says nginx is owned by another
        account, not the Easy DevOps service, so it cannot be signalled. A certificate renewal can
        fail at the nginx reload step with this cause, and the new files stay on disk.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> On Windows nginx is signalled through a
        named kernel event. nginx started from your Startup folder or as SYSTEM cannot be opened by{" "}
        <code className={C}>NT SERVICE\EasyDevOps</code>. The same happens if the service started
        nginx and your account tries to signal it without service-managed nginx.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> In an Administrator PowerShell on the
        server:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`ezz nginx status                 # shows Nginx owner and any Startup entries
ezz nginx startup-cleanup --confirm   # move Startup entries to backup, disable tasks/services
ezz nginx owner-fix --confirm         # briefly stops nginx, starts it under the service
# or turn on Settings -> Service: "nginx is managed by the service"
#   and "Start nginx with the service"`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        The owner fix sets both settings, verifies the new owner, and restores nginx and the previous
        settings if anything fails. A renewal succeeds only when the served certificate is the new
        one; run it again after the fix.
      </p>

      <h3 id="nginx-owner-startup" className="text-base font-bold mt-8 mb-3 text-foreground">
        Nginx owner is not the service / leftover Startup entry
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> <code className={C}>ezz nginx status</code>{" "}
        or <code className={C}>ezz service status</code> prints{" "}
        <code className={C}>Nginx owner: &lt;name&gt; (not the service — nginx is running as …)</code>{" "}
        and one or more <code className={C}>Nginx startup entry: shortcut|script|task|service …</code>{" "}
        lines. The dashboard shows the same banner; the Hub reports{" "}
        <code className={C}>nginx:status.owner</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> nginx was started by a Startup shortcut
        or script, a scheduled task or another service, or nginx is still installed/launched by an
        older setup. Easy DevOps detects these read-only and never deletes them.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Run{" "}
        <code className={C}>ezz nginx startup-cleanup --confirm</code> to move Startup shortcuts and
        scripts to <code className={C}>&lt;dataDir&gt;/nginx-backups/startup/&lt;YYYY-MM-DD&gt;/</code>{" "}
        (copy, verify, remove — never delete) and to export task XML / service config before
        disabling them. Then run <code className={C}>ezz nginx owner-fix --confirm</code> or turn on
        Settings → Service → &quot;nginx is managed by the service&quot; (and optionally &quot;Start
        nginx with the service&quot;). Confirm `ezz nginx status` shows{" "}
        <code className={C}>Nginx owner: NT SERVICE\EasyDevOps</code>.
      </p>

      <h3 id="pending-nginx-apply" className="text-base font-bold mt-8 mb-3 text-foreground">
        Saved changes not applied yet
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The dashboard shows a{" "}
        <strong className="text-foreground">Saved changes not applied yet</strong> banner with a
        Reload button on Overview, Nginx, Domains or SSL; <code className={C}>ezz service status</code>{" "}
        or <code className={C}>ezz nginx status</code> prints{" "}
        <code className={C}>Saved changes not applied yet - nginx has not reloaded them (&lt;reason&gt;). Run: ezz nginx reload</code>;
        the Hub receives <code className={C}>service:state.pendingNginxApply</code>. A CLI write
        exits 1 with <code className={C}>Saved, but nginx did not take it — reload failed: …</code>{" "}
        while <code className={C}>saved: true, applied: false</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The file passed <code className={C}>nginx -t</code>{" "}
        and stays on disk, but nginx did not reload it — the reload failed (often Access denied
        because nginx belongs to another account, or a service channel problem), nginx is stopped,
        or the managed service was unreachable. The marker is{" "}
        <code className={C}>&lt;dataDir&gt;/nginx-pending-apply.json</code> with reason{" "}
        <code className={C}>reload_failed</code>, <code className={C}>nginx_stopped</code> or{" "}
        <code className={C}>service_unreachable</code>. A failed <code className={C}>nginx -t</code>{" "}
        is different: the previous bytes were restored and nothing is pending.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Read the exact error in the banner or
        status line, fix its cause (for Access denied see{" "}
        <a href="#nginx-access-denied" className="text-primary hover:underline">nginx reload Access is
        denied</a>), start nginx if it is stopped, then run <code className={C}>ezz nginx reload</code>{" "}
        or press Reload in the dashboard. Any successful reload clears the marker.
      </p>

      <h3 id="nginx-file-mismatch" className="text-base font-bold mt-8 mb-3 text-foreground">
        &quot;The nginx file does not match this domain&apos;s settings&quot;
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The dashboard or API shows{" "}
        <strong className="text-foreground">The nginx file does not match this domain&apos;s
        settings</strong> with a diff and a <strong className="text-foreground">Rewrite from
        settings</strong> action; <code className={C}>ezz domains list</code> marks{" "}
        <code className={C}>nginx file does not match settings — ezz domains rewrite &lt;name&gt;</code>.
        A served-certificate check may say <code className={C}>fingerprint-differs</code>,{" "}
        <code className={C}>other-file-serves</code> or <code className={C}>no-https-server-block</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> A managed domain config file differs
        from what the stored settings would generate (edited outside Easy DevOps, or settings changed
        without regenerating the file). hand-edited files are reported as{" "}
        <code className={C}>hand-edited</code> and are never overwritten silently. Another file may
        be serving the name on 443, or the domain&apos;s file may have no 443 server block.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Run{" "}
        <code className={C}>ezz domains rewrite &lt;name&gt;</code> (dashboard: Rewrite from
        settings; API: <code className={C}>POST /api/domains/:name/rewrite-config</code>). It backs
        up, writes, runs <code className={C}>nginx -t</code> and reloads; a failed test restores the
        old file, a failed reload leaves the tested file pending. A hand-edited file needs
        confirmation or <code className={C}>--overwrite</code> (manual version backed up first). If
        another file defines the same name, resolve that with{" "}
        <a href="#nginx-conflicts" className="text-primary hover:underline">ezz nginx conflicts</a>{" "}
        or give the domain a port-443 block.
      </p>

      <h3 id="nginx-warnings" className="text-base font-bold mt-8 mb-3 text-foreground">
        nginx -t accepted the configuration with warnings
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> A config change succeeds and also says{" "}
        <code className={C}>nginx accepted the configuration with N warnings:</code> followed by{" "}
        <code className={C}>[warn]</code> lines (for example `conflicting server name`).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> nginx prints warnings for non-fatal
        problems. Warnings never fail the test and never trigger a restore; Windows now returns
        nginx&apos;s own exit code, and warnings are collected separately from error text. They are
        shown separately in CLI, API results and JSON as <code className={C}>warnings</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Nothing is broken, but read the warning:
        a conflicting server name means a later file for that name is ignored — see{" "}
        <a href="#nginx-conflicts" className="text-primary hover:underline">conflicting server
        names</a>. Other warnings usually point at a deprecated directive or a duplicate listen.
      </p>

      <h3 id="nginx-conflicts" className="text-base font-bold mt-8 mb-3 text-foreground">
        Conflicting server name / legacy certbot config
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> <code className={C}>nginx -t</code> warns{" "}
        <code className={C}>conflicting server name &quot;…&quot; ignored</code>; the dashboard shows a
        conflicts panel; <code className={C}>ezz nginx conflicts</code> lists a name with a used file
        and one or more duplicates marked legacy or managed.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Two files define the same{" "}
        <code className={C}>server_name</code> on the same port. nginx uses the first loaded file and
        ignores later ones. A leftover certbot config is usually the legacy duplicate.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> List the conflicts and move a non-winning
        legacy duplicate into the backup folder:
      </p>
      <CodeBlock lang="powershell" filename="PowerShell">{`ezz nginx conflicts
ezz nginx conflicts resolve example.com C:\\nginx\\conf.d\\old-certbot.conf --confirm`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        The file moves to <code className={C}>&lt;nginxDir&gt;/conf/easy-devops-backup/&lt;YYYY-MM-DD&gt;/</code>{" "}
        (never deleted), then nginx is tested and reloaded; a failed test or reload restores it. A
        managed duplicate is refused with <code className={C}>not_legacy</code> — edit or delete that
        domain in Easy DevOps. API: <code className={C}>GET /api/nginx/conflicts</code> and{" "}
        <code className={C}>POST /api/nginx/conflicts/resolve</code>.
      </p>

      <h3 id="backslash-cert-paths" className="text-base font-bold mt-8 mb-3 text-foreground">
        Backslash certificate paths in the nginx file
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The dashboard or{" "}
        <code className={C}>ezz domains list</code> warns{" "}
        <code className={C}>nginx file has backslash certificate paths — save the domain to rewrite
        it with forward slashes</code> (API <code className={C}>sslPathWarning</code>).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The real nginx file contains backslashes
        in <code className={C}>ssl_certificate</code> / <code className={C}>ssl_certificate_key</code>{" "}
        (which nginx treats as escapes). The warning is computed from the real file text only, so
        stored settings with old backslashes no longer cause a false warning.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Save the domain again (dashboard, CLI or
        Hub) — stored <code className={C}>ssl.certPath</code> and{" "}
        <code className={C}>ssl.keyPath</code> are normalised to forward slashes on every create and
        update and on <code className={C}>ezz service repair</code>. Active managed files with real
        backslashes are converted on Windows through the shared pipeline (backup, write,{" "}
        <code className={C}>nginx -t</code>, reload; restore on failed test, pending on failed
        reload). Disabled files are listed only; hand-edited files are reported only.
      </p>

      <h3 id="unmanaged-certificates" className="text-base font-bold mt-8 mb-3 text-foreground">
        Unmanaged certificates (C:/certbot/live/...)
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> The SSL page shows an UNMANAGED
        CERTIFICATES warning, <code className={C}>ezz ssl list</code> prints an unmanaged section, or{" "}
        <code className={C}>ezz ssl unmanaged</code> lists a certificate path such as{" "}
        <code className={C}>C:/certbot/live/example.com/fullchain.pem</code> with EXPIRED or NEAR
        EXPIRY (14 days or less).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> An active nginx file references a
        certificate stored outside <code className={C}>sslDir</code>. Easy DevOps does not manage or
        renew it.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Take it over:{" "}
        <code className={C}>ezz ssl take-over &lt;file|domain&gt; [--confirm] [--domain &lt;name&gt;]</code>{" "}
        or the dashboard&apos;s <strong className="text-foreground">Take over with Easy DevOps</strong>{" "}
        button (API <code className={C}>POST /api/ssl/unmanaged/take-over</code>). It issues a managed
        certificate for the name through the normal issue path, then points the nginx file at the
        managed files with backup, <code className={C}>nginx -t</code>, reload and restore on
        failure. An issuance failure changes nothing. API list:{" "}
        <code className={C}>GET /api/ssl/unmanaged</code>.
      </p>

      <h3 id="cloudflare-origin-errors" className="text-base font-bold mt-8 mb-3 text-foreground">
        Cloudflare 520, 521, 522 or 525 while issuing a certificate
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Preflight or the public challenge check
        reports <code className={C}>Cloudflare could not get a response ... (HTTP 520)</code>,{" "}
        <code className={C}>this server refused the connection ... (HTTP 521)</code>,{" "}
        <code className={C}>connection timeout ... (HTTP 522)</code> or{" "}
        <code className={C}>could not complete a TLS handshake ... (HTTP 525)</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Cloudflare reports the error on its own
        origin connection: 520 means no/empty response (often the old catch-all closed the challenge
        path), 521 the origin refused or is down, 522 a timeout, 525 a TLS handshake failure (the
        catch-all rejects TLS for unknown names).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Make sure the catch-all has the challenge
        location on ports 80 and 443 (turn reject-unknown on again or let the once-per-version
        upgrade run), start nginx and check port 80/443 and the firewall. For 525 use the HTTP-01
        challenge on port 80 (turn off Cloudflare &quot;Always Use HTTPS&quot; while issuing) or add
        the domain&apos;s config first.
      </p>

      <h3 id="cloudflare-redirect-loop" className="text-base font-bold mt-8 mb-3 text-foreground">
        Cloudflare Flexible redirect loop warning
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Saving a domain behind Cloudflare with
        the HTTP → HTTPS redirect on returns a warning with{" "}
        <code className={C}>code: &quot;cloudflare_redirect_loop&quot;</code> (it is not an error and
        the save succeeds).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Cloudflare&apos;s SSL/TLS mode is
        Flexible: Cloudflare talks HTTP to this server while nginx redirects HTTP to HTTPS, so the
        redirect loops.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Set Cloudflare SSL/TLS encryption mode to{" "}
        <strong className="text-foreground">Full (strict)</strong>. See{" "}
        <a href="/docs/ssl#cloudflare-ssl" className="text-primary hover:underline">Cloudflare SSL
        modes</a>.
      </p>

      <h3 id="repair-helper-list-failed" className="text-base font-bold mt-8 mb-3 text-foreground">
        Repair failed: could not list the operator helper processes
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server with 1.4.13,{" "}
        <code className={C}>ezz service repair</code> (or an update) stops right after{" "}
        <code className={C}>Stopping the service so the runtime copy can be replaced…</code> with:
      </p>
      <CodeBlock lang="text" filename="ezz service repair">{`warning: the operator helper did not become ready again within 15s; run ezz operator restart ...
Repair failed.
the operator helper could not be stopped before the runtime copy is replaced: could not list the operator
helper processes: spawn C:\\Windows\\System32\\powershell.exe ENOENT. The service was started again.`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> 1.4.13 spawned PowerShell as{" "}
        <code className={C}>C:\Windows\System32\powershell.exe</code>, which does not exist — Windows PowerShell 5.1
        lives at <code className={C}>C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe</code>. The helper
        process list could not be read, and that listing failure alone aborted the repair; the helper was then not
        started again, so the next resume timed out with a generic warning.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix (1.4.14).</strong> Update and repair from an Administrator PowerShell:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`cd C:\\
npm i -g easy-devops@1.4.14
ezz service repair
ezz operator status
ezz service status`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        1.4.14 resolves Windows PowerShell 5.1 through one resolver in <code className={C}>core/platform.js</code>{" "}
        (every PowerShell spawn uses it), and when the helper process list still cannot be read it ends the task
        with <code className={C}>schtasks /End</code> and stops the PIDs recorded in{" "}
        <code className={C}>&lt;dataDir&gt;\operator-helper\status.json</code> (the helper node and its pipe host),
        then checks that <code className={C}>runtime\node.exe</code> can really be replaced. A listing failure is
        only a logged warning; the repair continues. Only a still-locked <code className={C}>runtime\node.exe</code>{" "}
        fails, naming the holder PID and the fix. After the repair the helper is started again when it was
        running; if it does not become ready, the warning reports the real reason from{" "}
        <code className={C}>status.json</code> and the helper log.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        1.4.14 is still affected by the operator helper connection problem fixed in 1.4.15 — see{" "}
        <a href="/docs/windows-server#known-issues-windows-server" className="text-primary hover:underline">
          Known issues on Windows Server
        </a>{" "}
        and update to 1.4.15 or later (run <code className={C}>ezz service repair</code> afterwards so the
        helper gets the new script).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Workaround on 1.4.13.</strong> Stop the helper by hand before repairing:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell (1.4.13 workaround)">{`schtasks /End /TN EasyDevOps-OperatorHelper
$s = Get-Content "$env:ProgramData\\easy-devops\\operator-helper\\status.json" | ConvertFrom-Json
if ($s.pid) { Stop-Process -Id $s.pid -Force -ErrorAction SilentlyContinue }
Get-CimInstance Win32_Process | Where-Object { $_.CommandLine -match 'pipe-host\\.ps1' -and $_.CommandLine -match 'easy-devops-operator-helper' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }
ezz service repair
ezz operator start`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        On 1.4.13 <code className={C}>ezz operator stop</code> uses the same broken process lister, so the commands
        above end the task and the helper processes directly. The helper is optional; repair and the service work
        without it.
      </p>

      <h3 id="operator-helper-failed" className="text-base font-bold mt-8 mb-3 text-foreground">
        Operator helper: not installed, stopped, failed or version mismatch
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> <code className={C}>ezz service status</code>{" "}
        prints one of:{" "}
        <code className={C}>Operator helper: not installed (optional) - install with ezz operator install from an Administrator PowerShell</code>,{" "}
        <code className={C}>Operator helper: stopped - start it with ezz operator start (Administrator PowerShell)</code>,{" "}
        <code className={C}>Operator helper: failed - &lt;reason&gt;</code>, or{" "}
        <code className={C}>Operator helper: failed - version mismatch (helper v…, service v…). Fix: run ezz service repair from an Administrator PowerShell</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The helper is optional and Windows Server
        only; it is never installed by install, repair, recover or update. A helper failure never
        breaks the service — without it Hub process actions and deploys are refused with{" "}
        <code className={C}>service_account</code> and service-owned nginx cannot be reached. A
        version mismatch means the helper task runs a different Easy DevOps version than the service
        (usually after an update).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> In an Administrator PowerShell:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`ezz operator status
ezz operator install          # first time (optional)
ezz operator start            # or restart
ezz operator logs             # last 50 lines (--lines N)
ezz service repair            # after a version mismatch or update
ezz operator uninstall        # remove task and helper files only`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        The helper log is <code className={C}>&lt;dataDir&gt;/logs/operator-helper.log</code>; the
        status heartbeat is <code className={C}>&lt;dataDir&gt;/operator-helper/status.json</code>.
        If the key ACL read-back failed, nothing was registered — fix the data directory permissions
        and run install again. See{" "}
        <a href="/docs/windows-server#operator-helper" className="text-primary hover:underline">the
        operator helper</a> for what it can run.
      </p>

      <h3 id="operator-service-not-connected" className="text-base font-bold mt-8 mb-3 text-foreground">
        Operator helper is installed and running, but Hub deploys and process actions are refused
        <span className={badgeCurrent}>new in this release</span>{" "}
        <VersionBadge kind="changed" version="1.4.15" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server 1.4.12{" "}
        <code className={C}>status.json</code> showed <code className={C}>pipeReady: true</code> but{" "}
        <code className={C}>serviceConnected: false</code>; Hub deploys and process actions were refused
        and told you to install the operator helper even though it was installed.{" "}
        <code className={C}>ezz service status</code> said <code className={C}>nt authority\system</code>{" "}
        was &quot;not the Easy DevOps service&quot;, <code className={C}>ezz operator stop</code> did not
        stop the helper, and <code className={C}>ezz service uninstall</code> failed with{" "}
        <code className={C}>EPERM</code> on <code className={C}>runtime\node.exe</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom on 1.4.14.</strong> Repair works, but the helper log
        repeats{" "}
        <code className={C}>
          refused pipe client (unknown) (no SID): could not read the client identity
        </code>{" "}
        and the service/Hub refusal says{" "}
        <code className={C}>the operator helper is running but the service is not connected</code>. The
        message still named <code className={C}>NT SERVICE\EasyDevOps</code> and repeated &quot;Install
        the operator helper&quot; while the helper was installed.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The WinSW definition named{" "}
        <code className={C}>NT SERVICE\EasyDevOps</code>, but Windows actually ran the service as
        LocalSystem (<code className={C}>NT AUTHORITY\SYSTEM</code>). The pipe host, the refusal messages
        and the nginx owner check all compared against the virtual account name, so the real service was
        refused. Then 1.4.14 ran the pipe host as the non-elevated operator via S4U and identified
        clients with <code className={C}>GetImpersonationUserName()</code>; a non-elevated process cannot
        impersonate a SYSTEM client, so the identity came back null and the service was refused.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className={C}>ezz service status</strong> now prints{" "}
        <code className={C}>Service account: NT AUTHORITY\SYSTEM</code> and{" "}
        <code className={C}>configured as NT SERVICE\EasyDevOps, running as NT AUTHORITY\SYSTEM</code>{" "}
        (information only — 1.4.13 does not change which account the service runs as). The helper reads
        the live service identity and accepts that SID in addition to <code className={C}>NT SERVICE\EasyDevOps</code>.
        Since 1.4.15 the pipe host also reads the client PID with{" "}
        <code className={C}>GetNamedPipeClientProcessId</code> and accepts it as the service only when it
        is the live daemon <code className={C}>node.exe</code> (the helper resolves its PID from{" "}
        <code className={C}>Win32_Service EasyDevOps.ProcessId</code>); the HMAC handshake is still
        required. A readable PID that is not the daemon is refused and logged with the expected daemon
        PIDs; if identity and PID cannot be read it falls back to HMAC alone with one log line per host
        start. A stale <code className={C}>pipe-host.ps1</code> copy is refused with{" "}
        <code className={C}>pipe_host_version_mismatch</code> and <code className={C}>ezz service repair</code>{" "}
        copies the new script before starting the helper once.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.15 and run these from an
        Administrator PowerShell (the full per-version summary is in{" "}
        <a href="/docs/windows-server#known-issues-windows-server" className="text-primary hover:underline">
          Known issues on Windows Server
        </a>
        ):
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`cd C:\\
npm i -g easy-devops@1.4.15
ezz service repair
ezz operator status              # expect: Operator helper: running, service connected (v1.4.15)
ezz service status               # expect: Service account: <live account>`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <code className={C}>ezz operator status</code> prints{" "}
        <code className={C}>running, service not connected: &lt;reason&gt;</code> when the helper is up but
        the service channel is missing; the refused client identities, client/daemon PIDs and handshake
        failures are in <code className={C}>&lt;dataDir&gt;/logs/operator-helper.log</code>. The helper log
        line to expect after a successful connection includes{" "}
        <code className={C}>the Easy DevOps service authenticated (... pid &lt;daemon pid&gt;, via pid)</code>{" "}
        (or <code className={C}>via hmac</code> if identity/PID could not be read). To roll back:{" "}
        <code className={C}>npm i -g easy-devops@1.4.14</code>, then{" "}
        <code className={C}>ezz service repair</code>.
      </p>

      <h3 id="hub-process-action-refused-owner" className="text-base font-bold mt-8 mb-3 text-foreground">
        Hub restart of a deployed app says it &quot;belongs to OS user … not SYSTEM&quot; (1.4.16){" "}
        <VersionBadge kind="changed" version="1.4.17" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server 1.4.16 with the service
        running as LocalSystem and the operator helper connected, restarting, stopping or starting an app
        deployed through the helper from the Hub (or the local dashboard) is refused with{" "}
        <code className={C}>
          &quot;ez-cst-board&quot; belongs to OS user &quot;admin&quot;, not &quot;SYSTEM&quot;. PM2 keeps a
          separate process list per user. Sign in as that user to control it.
        </code>
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The app runs in the operator&apos;s (admin) PM2 —
        the PM2 the operator helper serves — but the owner check compared the app&apos;s PM2 owner with the
        service process&apos;s own OS username (<code className={C}>SYSTEM</code>) instead of routing by owner.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.17 from an Administrator PowerShell,
        then retry the action:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`cd C:\\
npm i -g easy-devops@1.4.17
ezz service repair
ezz operator status              # expect: Operator helper: running, service connected (v1.4.17)`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        1.4.17 routes by owner: an app owned by the recorded operator runs through the connected helper, an
        app owned by the live service identity runs directly, and a third owner is refused with the real
        owner, operator and helper state. If the helper is stopped or the service is not connected, the
        refusal says so — run <code className={C}>ezz operator restart</code> in an Administrator PowerShell.
        See{" "}
        <a href="/docs/windows-server#hub-actions-helper" className="text-primary hover:underline">
          Hub actions on apps deployed through the helper
        </a>
        .
      </p>

      <h3 id="sites-down-after-reboot" className="text-base font-bold mt-8 mb-3 text-foreground">
        Sites down after a reboot until someone signs in
        <span className={badgeFixed}>fixed in 1.4.18</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server after a reboot with
        nobody signed in, the sites stay down until someone signs in and starts PM2 or nginx. The
        operator helper log shows <code className={C}>[operator-helper] boot restore: resurrected</code>{" "}
        and a PM2 daemon runs with no apps, or <code className={C}>pm2 ls</code> in the operator&apos;s
        terminal is empty until <code className={C}>pm2 resurrect</code> is run there. The service log
        has no nginx line and nginx is not running.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Before 1.4.18 the helper ran{" "}
        <code className={C}>pm2 resurrect</code> without the operator&apos;s{" "}
        <code className={C}>PM2_HOME</code> and on the service runtime Node; a missing dump printed{" "}
        <code className={C}>No processes saved</code> with exit code 0 and was logged as{" "}
        <code className={C}>resurrected</code>. nginx had no boot start by default and logged nothing.
        Linux and Windows Personal were not affected by this Windows Server problem.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.18 and run{" "}
        <code className={C}>ezz service repair</code> from an Administrator PowerShell, then check{" "}
        <code className={C}>ezz service status</code> for the{" "}
        <code className={C}>After a reboot without sign-in:</code> block. What happens at boot, the
        log lines to look for, every warning and fix, the elevated PM2 daemon fix, the PM2-on-runtime-Node
        fix, the <code className={C}>dump.pm2</code> backups and the one-time{" "}
        <code className={C}>Start nginx with the service</code> default are in{" "}
        <a href="/docs/windows-server#reboot-without-sign-in" className="text-primary hover:underline">
          Sites come back after a reboot without sign-in
        </a>
        .
      </p>

      <h3 id="repair-runtime-copy-eperm" className="text-base font-bold mt-8 mb-3 text-foreground">
        ezz service repair: could not set the current runtime copy aside (EPERM)
        <span className={badgeFixed}>fixed in 1.4.18</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server,{" "}
        <code className={C}>ezz service repair</code> fails with{" "}
        <code className={C}>could not set the current runtime copy aside (EPERM), so nothing was changed; the service is running again.</code>{" "}
        It then lists each process holding{" "}
        <code className={C}>&lt;dataDir&gt;\runtime</code> as{" "}
        <code className={C}>pid &lt;pid&gt; &lt;name&gt; (&lt;user&gt;): &lt;command line&gt;</code>{" "}
        and ends with <code className={C}>Close any program holding the runtime folder open, then run ezz service repair again.</code>{" "}
        and <code className={C}>If no program is listed: Resource Monitor → CPU → Associated Handles, search for runtime.</code>
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> A process is running or loading{" "}
        <code className={C}>node.exe</code> from the runtime folder, so Windows refuses to rename the
        folder. The usual holder is PM2: before 1.4.18 the helper started the PM2 daemon and the apps
        with the service runtime Node, so a PM2 daemon or app kept the folder locked (and a later
        runtime update would change the Node the apps use). Repair waits up to 30 s for Easy
        DevOps&apos;s own daemon and helper processes and stops only those; PM2 and any other holder are
        never killed, and repair changes nothing while they remain.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> If the holder is PM2, repair prints the exact
        steps:
      </p>
      <CodeBlock lang="powershell" filename="PowerShell (operator) and Administrator PowerShell">{`# in the operator's PowerShell (not elevated)
pm2 save
pm2 kill

# in an Administrator PowerShell
ezz service repair

# back in the operator's PowerShell (not elevated)
pm2 resurrect`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        The message says: <code className={C}>PM2 runs on the Easy DevOps runtime copy. In the operator&apos;s PowerShell run: pm2 save; pm2 kill - then ezz service repair (Administrator PowerShell), then pm2 resurrect from a normal window. 1.4.18&apos;s operator helper starts PM2 with your own Node, so this does not come back.</code>{" "}
        For any other holder, close the program the repair listed, then run{" "}
        <code className={C}>ezz service repair</code> again. See{" "}
        <a href="/docs/windows-server#reboot-without-sign-in" className="text-primary hover:underline">
          Sites come back after a reboot without sign-in
        </a>
        .
      </p>

      <h3 id="ssl-stale-failure" className="text-base font-bold mt-8 mb-3 text-foreground">
        ezz ssl list shows FAILING for a renewed certificate
        <span className={badgeFixed}>fixed in 1.4.18</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong>{" "}
        <code className={C}>ezz ssl list</code> (and the dashboard) marks a certificate{" "}
        <code className={C}>FAILING</code> even though the certificate on disk was renewed after the
        failed attempt, or a certificate that is not due for renewal still shows{" "}
        <code className={C}>FAILING</code> from an old failure. The same stale state appears in Hub
        data.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> A recorded renewal failure in{" "}
        <code className={C}>sslAutoRenewState</code> was not cleared when the certificate on disk was
        newer than the failed attempt, and every recorded failure was shown as FAILING whether or not
        the certificate was due.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.18. A recorded failure is now
        cleared when the certificate on disk is newer than the failed attempt (notBefore or file
        mtime after the attempt). A certificate that is not due shows the note{" "}
        <code className={C}>last attempt failed on &lt;date&gt;: &lt;reason&gt;</code> and never
        FAILING; FAILING only when the certificate is due or expired and the last attempt failed. This
        change also applies on Linux and Windows Personal.
      </p>

      <h3 id="nginx-folder-permissions-status" className="text-base font-bold mt-8 mb-3 text-foreground">
        ezz service status: nginx folder permissions: ordinary users may be able to change them{" "}
        <VersionBadge kind="added" version="1.4.19" />{" "}
        <VersionBadge kind="changed" version="1.4.20" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server,{" "}
        <code className={C}>ezz service status</code> prints{" "}
        <code className={C}>nginx folder permissions: ordinary users may be able to change them — &lt;folder&gt;: &lt;reason&gt;</code>{" "}
        and <code className={C}>Run ezz nginx secure-dir --confirm from an Administrator PowerShell.</code>{" "}
        It may also list <code className={C}>review: &lt;path&gt; — &lt;group&gt;: &lt;why&gt;</code>{" "}
        lines.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Easy DevOps creates{" "}
        <code className={C}>C:\nginx</code> and the SSL folder under the drive root, so they inherit{" "}
        <code className={C}>C:\</code>&apos;s permissions. On Windows Server, Users can create files
        and folders in them; on a Windows client, Authenticated Users get Modify. Since 1.4.18 the
        service starts nginx at boot as SYSTEM, so a local user could replace{" "}
        <code className={C}>nginx.exe</code> or add a DLL or an included{" "}
        <code className={C}>.conf</code>. Explicit write grants and files owned by another account
        are listed as <code className={C}>review:</code> lines.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Run <code className={C}>ezz nginx secure-dir</code>{" "}
        to see what is open. Run <code className={C}>ezz nginx secure-dir --confirm</code> from an
        Administrator PowerShell (it offers to relaunch elevated). If it lists{" "}
        <code className={C}>review:</code> lines, remove that explicit grant or take ownership back
        by hand; Easy DevOps never changes them. If it says{" "}
        <code className={C}>your account has no access of its own here yet</code>, run{" "}
        <code className={C}>ezz service repair</code> elevated first.
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`ezz nginx secure-dir
ezz nginx secure-dir --confirm`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        What it changes, the saved permissions and how to undo them are in{" "}
        <a href="/docs/windows-server#nginx-folder-permissions" className="text-primary hover:underline">
          nginx and SSL folder permissions
        </a>
        .
      </p>

      <h3 id="nginx-folder-no-readable-entries" className="text-base font-bold mt-8 mb-3 text-foreground">
        ezz nginx secure-dir: C:\nginx: NOT fixed — the folder has no readable permission entries{" "}
        <VersionBadge kind="added" version="1.4.20" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server with 1.4.19,{" "}
        <code className={C}>ezz nginx secure-dir</code> reports{" "}
        <code className={C}>C:\nginx: NOT fixed — the folder has no readable permission entries</code>{" "}
        while the SSL folder is read and fixed. Ordinary users can still create files and folders in{" "}
        <code className={C}>C:\nginx</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> 1.4.19 kept only the last 64 KiB of the
        permission listing. <code className={C}>C:\nginx</code> with many subfolders is larger, so
        its own entries at the start of the listing were lost. The closing line survived, so the
        read looked complete but empty.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Upgrade to 1.4.20 from an Administrator
        PowerShell, then run <code className={C}>ezz nginx secure-dir</code> and{" "}
        <code className={C}>ezz nginx secure-dir --confirm</code>:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`cd C:\\
npm i -g easy-devops@1.4.20
ezz service repair
ezz service status
ezz nginx secure-dir
ezz nginx secure-dir --confirm`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        1.4.20 reads the full permission output and checks the service account&apos;s Modify grant
        after a fix. See{" "}
        <a href="/docs/windows-server#nginx-folder-permissions" className="text-primary hover:underline">
          nginx and SSL folder permissions
        </a>
        .
      </p>

      <h3 id="linux-nginx-binary-not-found" className="text-base font-bold mt-8 mb-3 text-foreground">
        Linux: nginx binary not found right after installing nginx (Debian){" "}
        <VersionBadge kind="added" version="1.4.20" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Debian, right after{" "}
        <code className={C}>apt-get install nginx</code>, Easy DevOps reports{" "}
        <code className={C}>nginx binary not found</code> or{" "}
        <code className={C}>nginx ✗ not installed</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> Debian leaves{" "}
        <code className={C}>/usr/sbin</code> off an ordinary user&apos;s PATH. nginx is installed
        there, so Easy DevOps did not find it.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Fixed in 1.4.20: Easy DevOps appends{" "}
        <code className={C}>/usr/local/sbin</code>, <code className={C}>/usr/sbin</code> and{" "}
        <code className={C}>/sbin</code> to its own PATH on Linux, after yours. On older versions,
        run the command with the full PATH or upgrade to 1.4.20.
      </p>

      <h3 id="linux-nginx-test-pid-permission" className="text-base font-bold mt-8 mb-3 text-foreground">
        Linux: nginx -t says test failed: open() &quot;/run/nginx.pid&quot; failed (13: Permission denied){" "}
        <VersionBadge kind="added" version="1.4.20" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Linux,{" "}
        <code className={C}>ezz nginx test</code> says{" "}
        <code className={C}>test failed</code> with{" "}
        <code className={C}>
          [emerg] open() &quot;/run/nginx.pid&quot; failed (13: Permission denied)
        </code>
        , and adding a domain in the dashboard answers{" "}
        <code className={C}>403 elevation_required</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> nginx 1.26 prints that line as{" "}
        <code className={C}>[emerg]</code> for a non-root test of a valid config. 1.4.19 and earlier
        treated it as a failure. Only that exact line is now forgiven; any other{" "}
        <code className={C}>[emerg]</code> is still an error. Fixed in 1.4.20.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Upgrade to 1.4.20.
      </p>

      <h3 id="linux-writes-refused-after-permissions" className="text-base font-bold mt-8 mb-3 text-foreground">
        Linux: Run it as the user that owns the nginx and SSL folders, or with sudo … after Settings → Linux Permissions{" "}
        <VersionBadge kind="added" version="1.4.20" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Right after Settings → Linux
        Permissions, nginx, SSL and domain commands are refused with{" "}
        <code className={C}>
          Run it as the user that owns the nginx and SSL folders, or with sudo …
        </code>
        .
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The access check tested{" "}
        <code className={C}>/etc/nginx</code>, which the setup never hands over; it grants only{" "}
        <code className={C}>/etc/nginx/conf.d</code> and the SSL folder. Fixed in 1.4.20: Linux now
        checks the folders Easy DevOps actually writes. With <code className={C}>--json</code> that
        refusal is one JSON document.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Upgrade to 1.4.20. Do not change ownership
        of <code className={C}>/etc/nginx</code>; only <code className={C}>/etc/nginx/conf.d</code>{" "}
        and the SSL folder are used.
      </p>

      <h3 id="linux-pm2-apps-down-after-reboot" className="text-base font-bold mt-8 mb-3 text-foreground">
        Linux: PM2 apps stay down after a reboot (boot restore: skipped - pm2 not installed){" "}
        <VersionBadge kind="added" version="1.4.20" />
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Linux, PM2 apps stay down after a
        reboot. The daemon log has{" "}
        <code className={C}>boot restore: skipped - pm2 not installed</code>, while the reboot check
        says all is well. <code className={C}>ezz service status</code> can warn{" "}
        <code className={C}>pm2 is in a folder the background service cannot see</code>.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The systemd service did not have the
        user&apos;s PATH, so a PM2 installed with your Node (nvm, a custom npm prefix) was invisible
        to it.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Upgrade to 1.4.20 and run{" "}
        <code className={C}>ezz service repair</code> once. It writes your PATH into the unit, and
        the reboot check warns when saved apps exist but the service cannot see pm2. Check the boot
        restore log:
      </p>
      <CodeBlock lang="bash" filename="Linux">{`journalctl -u easy-devops -b | grep "boot restore"
# expect: [pm2] boot restore: 1 of 1 apps online`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Apps also stopped after a repair or an update (before 1.4.20).</strong>{" "}
        After a reboot, PM2 ran inside the <code className={C}>easy-devops</code> service, so every{" "}
        <code className={C}>ezz service repair</code>, <code className={C}>ezz update</code> or{" "}
        <code className={C}>ezz runtime update</code> stopped all apps with it. 1.4.20 sets{" "}
        <code className={C}>KillMode=process</code> in the unit (the same repair writes it); until then,{" "}
        <code className={C}>pm2 resurrect</code> brings them back.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        Run <code className={C}>ezz service repair</code> once after upgrading, then check{" "}
        <code className={C}>ezz service status</code>.
      </p>

      <h3 id="unused-renewal" className="text-base font-bold mt-8 mb-3 text-foreground">
        Renewal says &quot;not used&quot; and sends no failure alert
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> Renewing a certificate returns{" "}
        <code className={C}>not used: SSL is off for this domain (or no file uses it)</code> with{" "}
        <code className={C}>skipped: &quot;unused&quot;</code> and <code className={C}>notUsed: true</code>{" "}
        (CLI exits 0, renew-all prints <code className={C}>○</code>). Automatic renewal records no
        failure and sends no alert.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> No enabled domain has SSL on for that
        certificate and no active nginx config references its files (for example the domain was
        disabled, SSL was turned off, or nginx still points at an unmanaged path).
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> This is a note, not a failure. If the
        certificate should be renewed, enable SSL on its domain or point its nginx config at the
        managed certificate (for an outside path, use{" "}
        <a href="#unmanaged-certificates" className="text-primary hover:underline">Take over with
        Easy DevOps</a>), then renew again. A previous failed renewal state for an unused
        certificate is cleared automatically.
      </p>

      <h3 id="operator-task-xml-malformed" className="text-base font-bold mt-8 mb-3 text-foreground">
        Windows Server: ezz operator install fails with ERROR: The task XML is malformed
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server,{" "}
        <code className={C}>ezz operator install</code> from an Administrator PowerShell stops at task
        registration with <code className={C}>ERROR: The task XML is malformed</code> from{" "}
        <code className={C}>schtasks.exe /Create /XML</code>, even though the task XML is well formed.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> 1.4.11 wrote the generated task XML as UTF-8
        with an <code className={C}>encoding=&quot;UTF-8&quot;</code> declaration, but{" "}
        <code className={C}>schtasks.exe /Create /XML</code> reads the file as UTF-16 LE with a BOM, so it
        rejected it.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.12 or later, then run both
        commands from an Administrator PowerShell:
      </p>
      <CodeBlock lang="powershell" filename="Administrator PowerShell">{`ezz operator install --dry-run   # validate and print the task definition, account and launch target
ezz operator install`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <code className={C}>--dry-run</code> registers nothing and needs no elevation. 1.4.12 writes{" "}
        <code className={C}>&lt;?xml version=&quot;1.0&quot; encoding=&quot;UTF-16&quot;?&gt;</code> and{" "}
        <code className={C}>&lt;Task version=&quot;1.3&quot; ...&gt;</code> as UTF-16 LE with a BOM and
        validates the XML before registering (the deployment tests validate it against the official Task
        Scheduler schema). If registration still fails, the generated XML is kept at{" "}
        <code className={C}>C:\ProgramData\easy-devops\logs\operator-task-failed.xml</code> (no secrets —
        only the task definition) and the exact <code className={C}>schtasks</code> output and path are
        printed (JSON: <code className={C}>failedXmlPath</code> and <code className={C}>output</code>).
        Nothing is left half-installed: no key, no copied pipe-host script, no task and no recorded install,
        so status stays &quot;not installed&quot;; a pre-existing helper&apos;s key, script and task are left
        untouched. Inspect the kept XML and the exact output, fix the cause, then run{" "}
        <code className={C}>ezz operator install</code> again.
      </p>

      <h3 id="elevated-powershell-join-path" className="text-base font-bold mt-8 mb-3 text-foreground">
        Elevated PowerShell prints Join-Path : Cannot bind argument to parameter &apos;Path&apos; because it is null
        <span className={badgeCurrent}>new in this release</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Symptom.</strong> On Windows Server 1.4.11, every elevated
        relaunch or install window printed{" "}
        <code className={C}>
          Join-Path : Cannot bind argument to parameter &apos;Path&apos; because it is null.
        </code>{" "}
        at the <code className={C}>PSModulePath</code> line.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-2">
        <strong className="text-foreground">Cause.</strong> The elevated window cleared inherited variables
        and rebuilt a small subset from the Machine registry; when the{" "}
        <code className={C}>ProgramFiles</code> Machine lookup was empty,{" "}
        <code className={C}>$env:ProgramFiles</code> was null and <code className={C}>Join-Path</code>{" "}
        bound a null path.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-8">
        <strong className="text-foreground">Fix.</strong> Update to 1.4.12 or later; no action is needed.
        The elevated window still clears inherited variables, then loads the full Machine environment from
        Windows, resolves standard folders with{" "}
        <code className={C}>[Environment]::GetFolderPath</code> and guarded fallbacks, skips any path that
        cannot be resolved, and builds <code className={C}>PSModulePath</code> only from resolved folders.
        The same prologue is in the elevated service-install body, and the nginx download/extract commands
        no longer use an unchecked <code className={C}>$env:TEMP</code>. The error is gone automatically.
      </p>

      <h3 id="cmd-vs-powershell" className="text-base font-bold mt-8 mb-3 text-foreground">
        cmd versus PowerShell
        <span className={badgeAny}>any version</span>
      </h3>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Symptom.</strong> A command that works in cmd does nothing
        in PowerShell, or an environment variable prints empty.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        <strong className="text-foreground">Cause.</strong> The two shells name the same things
        differently, and <code className={C}>sc</code> means <code className={C}>Set-Content</code> in
        PowerShell. Use the form for the shell you are in:
      </p>
      <table className="w-full text-sm border-collapse mb-8">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Task</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">cmd</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">PowerShell</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 text-xs font-semibold text-foreground whitespace-nowrap">Query the service</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary">sc query EasyDevOps</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary">sc.exe query EasyDevOps</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-xs font-semibold text-foreground whitespace-nowrap">Restart it</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary">sc stop EasyDevOps<br />sc start EasyDevOps</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary">Restart-Service EasyDevOps<br />Get-Service EasyDevOps</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-xs font-semibold text-foreground whitespace-nowrap">Data directory</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary">%APPDATA%</td>
            <td className="py-3 px-4 font-mono text-[11px] text-primary">$env:APPDATA</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-xs font-semibold text-foreground whitespace-nowrap">Server mode</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed" colSpan={2}>
              Run Easy DevOps commands from an <strong className="text-foreground">Administrator PowerShell</strong>.
            </td>
          </tr>
        </tbody>
      </table>

      <h2 id="recover" className="text-xl font-bold mt-10 mb-4 text-foreground">
        How to recover
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Five commands cover almost every recovery. Run the Windows ones in an Administrator terminal
        when the service is in Server mode.
      </p>
      <CodeBlock lang="bash" filename="terminal">{`ezz service install     # safe to repeat; re-registers the service
ezz service restart     # stop and start in one step
ezz service repair      # after nginx/SSL path changes or an update
ezz service recover     # repairs a service broken by an earlier upgrade
ezz service uninstall   # keeps the data by default; nginx and sites untouched`}</CodeBlock>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-10">
        <li><strong className="text-foreground">Reinstall</strong> — <code className={C}>ezz service install</code> is safe to repeat; it re-registers the service.</li>
        <li><strong className="text-foreground">Stop, start, restart</strong> — <code className={C}>ezz service stop|start|restart</code>, or services.msc, or <code className={C}>sc.exe stop EasyDevOps</code> and <code className={C}>sc.exe start EasyDevOps</code>. On Linux, <code className={C}>sudo systemctl restart easy-devops</code>.</li>
        <li><strong className="text-foreground">Repair</strong> — <code className={C}>ezz service repair</code> after changing nginx or SSL paths, or after an update.</li>
        <li><strong className="text-foreground">Recover</strong> — <code className={C}>ezz service recover</code>{" "}<VersionBadge kind="added" version="1.4.7" /> after a 1.4.4–1.4.6 upgrade, or whenever the files under <code className={C}>bin</code> or <code className={C}>runtime</code> are unreadable. Windows Server mode only on Windows; Linux uses sudo.</li>
        <li><strong className="text-foreground">Uninstall</strong> — <code className={C}>ezz service uninstall</code> asks whether to keep the data in <code className={C}>C:\ProgramData\easy-devops</code> (the default) or move it back to <code className={C}>%APPDATA%</code>. nginx and your sites are never touched.</li>
      </ul>

      <h2 id="asking-for-help" className="text-xl font-bold mt-10 mb-4 text-foreground">
        What to send when asking for help
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Open an issue at{" "}
        <a href="https://github.com/omar00050/Easy-DevOps/issues" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
          github.com/omar00050/Easy-DevOps/issues
        </a>{" "}
        and include:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>The full output of <code className={C}>ezz service status</code>.</li>
        <li>The last ~50 lines of the relevant logs — <code className={C}>ezz service logs</code>, or the files above, or <code className={C}>journalctl</code>.</li>
        <li><code className={C}>ezz --version</code>, or the banner.</li>
        <li>Windows edition and build (<code className={C}>winver</code>, or <code className={C}>Get-ComputerInfo -Property OsName,OsVersion</code>), or the Linux distribution (<code className={C}>cat /etc/os-release</code>).</li>
        <li>The Node version.</li>
      </ul>

      <div className="mb-4 rounded-xl border border-amber-500/20 bg-amber-500/[0.06] p-5 text-sm">
        <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-500">warning</div>
        <p className="text-muted leading-relaxed">
          Remove secrets before posting: Hub connection strings and pairing links, passwords, tokens,
          webhook URLs, Telegram bot tokens, environment values and private keys.
        </p>
      </div>

      <DocsPagination
        prev={{ title: "Security advisories", href: "/docs/security-advisories", section: "Operations" }}
        next={{ title: "Dashboard API", href: "/docs/api", section: "Reference" }}
      />
    </DocPage>
  );
}
