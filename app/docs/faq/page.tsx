import type { Metadata } from "next";
import DocsPagination from "@/components/DocsPagination";
import DocPage from "@/components/DocPage";
import Accordion from "@/components/Accordion";

export const metadata: Metadata = {
  title: "FAQ & Troubleshooting",
  description:
    "Frequently asked questions and troubleshooting guide for Easy DevOps CLI — installation issues, password changes, SSL port conflicts, and more.",
  keywords: ["Easy DevOps FAQ", "Easy DevOps troubleshooting", "DevOps CLI common issues", "SSL port 80 in use", "command not found"],
  alternates: { canonical: "/docs/faq" },
  openGraph: {
    type: "article",
    url: "/docs/faq",
    siteName: "Easy DevOps",
    title: "FAQ & Troubleshooting",
    description:
      "Answers and fixes for common Easy DevOps problems — install errors, password resets, SSL port conflicts and more.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ & Troubleshooting",
    description:
      "Answers and fixes for common Easy DevOps problems — install errors, password resets, SSL port conflicts and more.",
  },
};

const faqSchemaData = [
  {
    question: '"ezz: command not found" or "easy-devops: command not found" after install?',
    answer: "Open a new terminal so the PATH can update. If it still fails, run npm bin -g and add the output directory to your PATH. For Linux users with permission issues, prefix the install command with sudo. Both ezz and easy-devops are registered as bin aliases — either one will launch the CLI.",
  },
  {
    question: "There is no default password. How does the first login work?",
    answer: "A fresh dashboard has no password and no built-in account. The first visit shows a setup screen: set a password, which requires the one-time setup code printed in the server's terminal or service log (six digits, 24 hours; ezz dashboard setup-code issues a new one), or choose no-password mode. No-password mode is offered only when the dashboard listens on 127.0.0.1 and the request comes from this machine.",
  },
  {
    question: "How do I change or reset the dashboard password?",
    answer: "From the dashboard: Settings → Access and authentication, then set a new password. From the CLI: Settings → Dashboard Auth, then Password. The new password is stored as a scrypt hash (the old plain-text field is migrated and cleared). No old password is required from the CLI. If the dashboard is in no-password mode, choosing Password again sets one.",
  },
  {
    question: 'SSL issuance fails with a "port 80 in use" error.',
    answer: "You do not need to stop nginx for HTTP-01. In the default proxy mode nginx keeps running and forwards /.well-known/acme-challenge/ to a loopback listener Easy DevOps starts on acmeChallengePort (8089). If a local preflight fails, the usual cause is outside Easy DevOps: the domain's DNS does not point here, port 80 is blocked by a firewall, an AAAA record points elsewhere, or a CDN intercepts the path. Standalone mode (which stops nginx and always restores it) is only a fallback when nginx is not running, or an explicit setting. DNS-01 avoids port 80 entirely.",
  },
  {
    question: "What is acmeEmail and why is it required?",
    answer: "The acmeEmail setting registers your ACME account with Let's Encrypt. Issuance is refused until one is set — Let's Encrypt uses it for account recovery and expiry notices. Set it in Settings before issuing certificates.",
  },
  {
    question: "Can I use Easy DevOps on macOS?",
    answer: "Not as a supported server platform. src/core/platform.js has exactly two branches, Windows and everything else; there is no darwin branch anywhere in src/. The CLI and dashboard can start and use ~/.config/easy-devops, but ezz service install resolves to a systemd unit on every non-Windows platform, and nginx control is built as sudo -n /usr/bin/systemctl ... nginx with a sudoers rule for /usr/bin/systemctl — neither exists on macOS, which uses launchd. Treat macOS as unsupported for the service and for nginx control.",
  },
  {
    question: "How do I run the dashboard directly without the CLI menu?",
    answer: "Run ezz --dash to start it in the foreground and print its URL. From a source checkout, npm run dashboard starts the Express + Socket.io server directly. Access it at http://127.0.0.1:6443 (Linux default) or your configured port and bind address. Alternatively, run ezz and select Open Dashboard from the main menu.",
  },
  {
    question: "Wildcard domains — why is DNS-01 the only option?",
    answer: "Let's Encrypt does not support HTTP-01 for wildcard certificates. DNS-01 is the only validation method that can prove control of *.domain.com, so HTTP-01 issuance for a wildcard is refused. Wildcard certificates are also never renewed automatically: they need a TXT record a person adds, so they keep the expiry warning instead.",
  },
  {
    question: "Where is the data stored?",
    answer: "The database lives in a persistent directory that survives npm updates — Linux and other non-Windows platforms: ~/.config/easy-devops/easy-devops.sqlite, Windows personal: %APPDATA%\\easy-devops\\easy-devops.sqlite, Windows Server mode: C:\\ProgramData\\easy-devops\\easy-devops.sqlite. SSL certificates are stored under sslDir (default: /etc/easy-devops/ssl/ on Linux, C:\\easy-devops\\ssl\\ on Windows). A v1.0.x package-relative database is copied in once on first run.",
  },
  {
    question: 'Dashboard says the Linux permissions are not configured on nginx start/stop/reload.',
    answer: 'The dashboard runs headless, so sudo cannot prompt there — and it never asks for your password. Open Settings → Linux Permissions in the dashboard to see the exact commands and copy them into a terminal, where sudo asks you. The CLI route is Settings → Setup Linux Permissions. The rule written to /etc/sudoers.d/easy-devops grants exactly five commands: /usr/bin/systemctl start|stop|reload|restart|status nginx. Nothing else, and no wildcards.',
  },
  {
    question: 'Is an "nginx config test failed" message wrong when it also says "syntax is ok"?',
    answer: 'A non-root nginx -t can print "syntax is ok" and still exit non-zero because it cannot write /run/nginx.pid. The config may be valid. Easy DevOps checks the output text as well as the exit code, so it reports that case correctly. It always runs nginx -t without sudo: the test is read-only.',
  },
  {
    question: "Why does the dashboard warn that PM2 is not installed?",
    answer: "PM2 runs your deployed apps and the apps you start yourself; Easy DevOps itself is a native service and works without it. Install it with npm install -g pm2, accept the installer's offer, or press Install PM2 on the dashboard's Deployments page — the same command in every case, into your own npm prefix and default PM2_HOME. On a Windows Server the service runs as NT SERVICE\\EasyDevOps and cannot use your PM2 directly; install the optional operator helper (ezz operator install, Administrator PowerShell) so the Hub and boot restore can use your PM2, or see PM2 on Windows Server for what still manages the apps.",
  },
  {
    question: "Updating on Windows fails with EBUSY on npm\\node_modules\\easy-devops. What now?",
    answer: "The old version is intact and nothing changed. Windows locks files in the package folder, usually because the PM2 God Daemon or a lingering ezz/dashboard window has its working directory or a loaded module there. Easy DevOps lists the blocking processes with their fixes and never kills them. Run cd C:\\ && pm2 save && pm2 update, close any listed ezz/dashboard window, then run npm install -g easy-devops@<version>. Run ezz service repair only if the service is not running. The failed run is recorded in update-status.json and logs/update.log; the next ezz start prints a one-time summary.",
  },
  {
    question: "What is the operator helper on Windows Server?",
    answer: "An optional Windows Server scheduled task (EasyDevOps-OperatorHelper) that runs as your operator account with S4U (no password stored), least privilege and a boot trigger. It accepts only a fixed allow-list of pm2, npm and git commands over a private, authenticated pipe whose PowerShell 5.1 host checks the client's Windows identity. Install it with ezz operator install from an Administrator PowerShell; it is never installed by install, repair or update, and a helper failure never breaks the service. It lets the Hub and boot restore use your PM2 and lets service-owned nginx be controlled through the service. Manage it with ezz operator status|start|stop|restart|logs|uninstall.",
  },
  {
    question: "Why does nginx reload fail with Access is denied on Windows Server?",
    answer: "On Windows nginx is signalled through a named event. If nginx was started from the Startup folder or as SYSTEM, the Easy DevOps service account cannot open that object, so renewal or config reloads fail with OpenEvent(...) failed (5: Access is denied). From an Administrator PowerShell run ezz nginx startup-cleanup --confirm to move Startup entries to the backup folder, then ezz nginx owner-fix --confirm (or turn on Settings → Service → 'nginx is managed by the service' and 'Start nginx with the service'). The owner fix stops nginx briefly, starts it under the service and restores the previous state on failure.",
  },
  {
    question: 'What does "The nginx file does not match this domain\'s settings" mean?',
    answer: "The managed nginx file differs from what the stored settings would generate. The dashboard and API show the diff and a Rewrite from settings action; CLI: ezz domains rewrite <name>; Hub: rewrite. A rewrite backs up, writes, tests with nginx -t and reloads. A failed test restores the old file; a passed test whose reload fails keeps the tested file as 'Saved changes not applied yet' until ezz nginx reload succeeds. A hand-edited file needs confirmation or --overwrite.",
  },
  {
    question: "Why does Cloudflare show 520, 521, 522 or 525 while adding a domain?",
    answer: "Those are Cloudflare origin errors: 520 no/empty response (often the old catch-all closing the challenge path), 521 origin refused/down, 522 timeout, 525 TLS handshake failed (the catch-all rejects TLS for unknown names). The catch-all now keeps /.well-known/acme-challenge/ open on ports 80 and 443, so a new domain behind Cloudflare can get its first certificate. For 525 use the HTTP-01 challenge on port 80 (turn off Cloudflare 'Always Use HTTPS' while issuing) or add the domain's config first.",
  },
  {
    question: "Why does saving a Cloudflare domain warn about a redirect loop?",
    answer: "The domain is marked behind Cloudflare with the HTTP → HTTPS redirect on, and the save returns a non-fatal cloudflare_redirect_loop warning. If Cloudflare's SSL/TLS encryption mode is Flexible, Cloudflare talks HTTP to this server while nginx redirects HTTP to HTTPS, which loops. Set Cloudflare's SSL/TLS mode to Full (strict).",
  },
  {
    question: "Why does renewing a certificate say 'not used'?",
    answer: "No enabled domain has SSL on for that certificate and no active nginx file references its files. Easy DevOps skips it with 'not used: SSL is off for this domain (or no file uses it)' instead of spending Let's Encrypt's failure budget. It is a note, not a failure: no failure alert is sent and an older failed state is cleared. Enable SSL on the domain or point the config at the managed certificate (Take over with Easy DevOps for an outside path), then renew again.",
  },
  {
    question: "What are unmanaged certificates and what does Take over do?",
    answer: "An unmanaged certificate is referenced by an active nginx file but stored outside sslDir, for example C:/certbot/live/example.com. Easy DevOps lists them with ezz ssl unmanaged (and on the SSL page) and does not renew them. Take over with Easy DevOps (ezz ssl take-over <file|domain> --confirm, or the dashboard button) issues a managed certificate for the name through the normal issue path, then points the nginx file at the managed files with backup, nginx -t, reload and restore on failure. An issuance failure changes nothing.",
  },
  {
    question: 'Why does "conflicting server name" appear in nginx -t warnings?',
    answer: "Two nginx files define the same server_name on the same port; nginx uses the first loaded file and ignores later ones. Warnings never fail the config test and are shown separately. Run ezz nginx conflicts to see the files, then ezz nginx conflicts resolve <name> <file> --confirm to move a non-winning legacy duplicate (such as a leftover certbot config) to <nginxDir>/conf/easy-devops-backup/<date>/ — it is never deleted, and nginx is tested and reloaded. A managed duplicate is refused; edit or delete that domain in Easy DevOps instead.",
  },
  {
    question: 'The Hub says "Reject unknown domains" needs a newer Easy DevOps. Why?',
    answer: "The Hub's control needs the agent capability added in Easy DevOps 1.4.11 (capabilities.manage and challengePath in nginx:status). The Hub side already handles the check: without the capability it disables the switch and shows 'Needs Easy DevOps 1.4.11 or later on this server.' Update Easy DevOps on the server, then try again.",
  },
];

export default function FAQPage() {
  const items = faqSchemaData;

  return (
    <DocPage
      section="Help"
      title="FAQ & Troubleshooting"
      description="Answers to common questions and known issues."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqSchemaData.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }),
        }}
      />

      <Accordion items={items} />

      <div className="mt-10 bg-surface border border-border rounded-xl p-6 text-sm">
        <p className="text-muted">Still need help? <a href="https://github.com/omar00050/Easy-DevOps/issues" target="_blank" className="text-primary hover:underline font-medium">Open an issue on GitHub</a> or reach out for support.</p>
      </div>

      <DocsPagination
        prev={{ title: "Platform Support", href: "/docs/platform", section: "Reference" }}
      />
    </DocPage>
  );
}
