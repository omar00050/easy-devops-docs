import type { Metadata } from "next";
import DocsPagination from "@/components/DocsPagination";
import DocPage from "@/components/DocPage";
import CodeBlock from "@/components/CodeBlock";

export const metadata: Metadata = {
  title: "How Easy DevOps runs on Windows Server",
  description:
    "Why Easy DevOps runs as a Windows service under the limited NT SERVICE\\EasyDevOps account, the operator helper planned for 1.4.11, what works today, and what 1.4.10 changes for the administrator's account.",
  keywords: [
    "Easy DevOps Windows Server",
    "NT SERVICE\\EasyDevOps",
    "Windows service account",
    "operator helper 1.4.11",
    "Windows Server mode",
    "PM2 Windows Server",
    "nginx folder access Windows Server",
    "Easy DevOps service account",
  ],
  alternates: { canonical: "/docs/windows-server" },
  openGraph: {
    type: "article",
    url: "/docs/windows-server",
    siteName: "Easy DevOps",
    title: "How Easy DevOps runs on Windows Server",
    description:
      "Why the daemon is a Windows service under a limited account, what the Hub can and cannot do today, and what 1.4.10 changes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "How Easy DevOps runs on Windows Server",
    description:
      "Why the daemon is a Windows service under a limited account, what the Hub can and cannot do today, and what 1.4.10 changes.",
  },
};

const C = "font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded";

export default function WindowsServerPage() {
  return (
    <DocPage
      section="Operations"
      title="How Easy DevOps runs on Windows Server"
      description="On Windows Server, Easy DevOps runs as a Windows service under a limited account. That keeps the server safe and always on — and it means the service is not you. Here is what that changes, what works today, and what is planned next."
    >
      <h2 id="why-service" className="text-xl font-bold mt-10 mb-4 text-foreground">
        Why the daemon is a Windows service under a limited account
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
        is always on and reachable from outside, it gets the <strong className="text-foreground">
        least power it needs</strong> — not your administrator rights. It only has the folders and
        files Easy DevOps installed it with.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        The names, paths and permissions are the same as on the{" "}
        <a href="/docs/pm2-windows-server" className="text-primary hover:underline">
          PM2 on Windows Server
        </a>{" "}
        page. Nothing here asks for or stores a password.
      </p>

      <h2 id="operator-helper" className="text-xl font-bold mt-10 mb-4 text-foreground">
        The operator helper is planned for 1.4.11
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Your PM2 belongs to <em>your</em> account. The service runs as{" "}
        <code className={C}>NT SERVICE\EasyDevOps</code> and cannot see or control it. A helper
        that lets the service ask your account to start, stop or restart your PM2 apps — and lets
        the Hub control them — is{" "}
        <strong className="text-foreground">planned for 1.4.11</strong>. It is not in 1.4.10.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Why it waits: the two accounts need a locked-down channel that only those two accounts can
        use. Windows has the pieces for that, but Node cannot create such a channel on its own
        without adding a native module, and a channel that any local account could read or take
        over would be worse than no helper at all. The chosen design uses a Windows
        PowerShell helper with a private pipe and a check on both sides. It will be built and
        tested on a real Windows Server before it is published — not only in tests.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        Until then the refusals from 1.4.9 stay in place, with their reason and the next step. The
        texts say the helper is planned for 1.4.11.
      </p>

      <h2 id="what-works" className="text-xl font-bold mt-10 mb-4 text-foreground">
        What works today
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Nothing is silently missing. Easy DevOps tells you what it cannot do instead of creating a
        second PM2 or failing halfway:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Action</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Today on Windows Server</th>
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
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Work as the operator account, because the service and your account share the database and folders.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Nothing, once 1.4.10 folder access is applied — see below.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Hub process actions</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Refused with <code className={C}>service_account</code> before any <code className={C}>pm2</code> runs. The message names the account that owns PM2 and says the helper is planned for 1.4.11.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Manage the apps on the server as that account, or wait for 1.4.11.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Hub deploys</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Refused the same way before the deploy lock, run record or release folder is created. A refused deploy leaves nothing behind.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Deploy from the local dashboard as the account that owns PM2, or run <code className={C}>ezz deploy run &lt;app&gt;</code> from your terminal.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 text-foreground font-medium whitespace-nowrap">Hub nginx, SSL and config actions</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Work through the service account, as they did in 1.4.9.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Nothing.</td>
          </tr>
        </tbody>
      </table>
      <p className="text-sm text-muted leading-relaxed mb-10">
        On Linux and in Windows Personal mode the daemon and the operator are the same account, so
        there is no helper to wait for. PM2, deploys and Hub process actions work through the Hub
        there today.
      </p>

      <h2 id="whats-new" className="text-xl font-bold mt-10 mb-4 text-foreground">
        What 1.4.10 changes on Windows Server
      </h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Before 1.4.10 the service could reach the nginx and SSL folders, but your non-elevated
        account could not always write them, and certificate keys renewed by the daemon could not be
        read by your account. In 1.4.10:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          <strong className="text-foreground">Your account gets access to the nginx and SSL folders.</strong>{" "}
          Install, repair, recover and the post-update step add one inherited Modify grant for your account
          on the live <code className={C}>nginxDir</code> and <code className={C}>sslDir</code> from
          Settings. The previous permissions are saved first and restored if the grant or its
          read-back fails. Nothing is granted to Users or Everyone, and SYSTEM and Administrators keep
          Full Control.
        </li>
        <li>
          <strong className="text-foreground">Certificate keys are readable by your account too.</strong>{" "}
          Private keys keep their explicit, non-inherited list: SYSTEM, Administrators, the service
          account and your account. The daemon renews a certificate and your
          non-elevated dashboard can still use it.
        </li>
        <li>
          <strong className="text-foreground">If the folder grant fails, the service still works.</strong>{" "}
          Install, repair and update complete and report the reason.{" "}
          <code className={C}>ezz service status</code> shows{" "}
          <code className={C}>Operator folder access: failed — …</code> and the fix: run{" "}
          <code className={C}>ezz service repair</code> from an Administrator PowerShell.
        </li>
        <li>
          <strong className="text-foreground">You are told at once if a folder is not accessible.</strong>{" "}
          The CLI offers <code className={C}>Relaunch as administrator?</code> in a terminal, or
          prints the exact fix in a script. The dashboard shows the elevation message instead of
          failing silently. See{" "}
          <a href="/docs/service#administrator-rights" className="text-primary hover:underline">
            which actions need an elevated Administrator
          </a>.
        </li>
        <li>
          <strong className="text-foreground">The service account still never spawns PM2 or npm.</strong>{" "}
          1.4.10 does not change that, and it does not create a second PM2. The boot-restore switch in
          Settings → General is disabled on Windows Server for the same reason. The operator helper
          is planned for 1.4.11.
        </li>
      </ul>
      <CodeBlock lang="powershell" filename="Administrator PowerShell (only if status reports a failure)">{`ezz service status
# Operator folder access: failed — ...
ezz service repair`}</CodeBlock>
      <p className="text-sm text-muted leading-relaxed mb-10">
        A plain <code className={C}>npm i -g easy-devops</code> does not run the post-update step.
        Use <code className={C}>ezz update</code> from an Administrator PowerShell, or run{" "}
        <code className={C}>ezz service repair</code> once as administrator after installing a new
        version.
      </p>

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
