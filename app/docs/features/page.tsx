import type { Metadata } from "next";
import DocsPagination from "@/components/DocsPagination";
import DocPage from "@/components/DocPage";
import VersionBadge from "@/components/VersionBadge";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore Easy DevOps features: Nginx management, Let's Encrypt SSL/TLS certificates (HTTP-01 & DNS-01), wildcard certs, domain reverse proxy configs, Node.js version switching, real-time dashboard, and Discord/Telegram notifications.",
  keywords: ["Nginx management", "SSL certificates", "Let's Encrypt", "DNS-01", "HTTP-01", "wildcard SSL", "domain management", "Node.js switching", "reverse proxy", "real-time dashboard", "Discord notifications", "Telegram notifications"],
  alternates: { canonical: "/docs/features" },
  openGraph: {
    type: "article",
    url: "/docs/features",
    siteName: "Easy DevOps",
    title: "Features",
    description:
      "Nginx management, Let's Encrypt SSL (HTTP-01 & DNS-01), wildcard certs, Node.js switching, live dashboard and notifications.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Features",
    description:
      "Nginx management, Let's Encrypt SSL (HTTP-01 & DNS-01), wildcard certs, Node.js switching, live dashboard and notifications.",
  },
};

const features = [
  { icon: "🌐", title: "Nginx Management", desc: "Start, stop, reload, and view error logs. Built-in config editor. Install nginx with apt-get on Linux, or from the current stable build on nginx.org on Windows (winget is not used)." },
  { icon: "🔑", title: "SSL Certificates", desc: "Issue and renew Let's Encrypt certs via acme-client. HTTP-01, DNS-01, wildcard certs, automatic renewal in the background, expiry tracking, a certificate suggestion when you add a domain, and deletion that is refused while a config still references it." },
  { icon: "🚀", title: "Deployments", badge: true, desc: "Put a project from a git repository on the server: fetched, built and started under PM2, with a health check, automatic rollback and earlier releases kept. Link a domain, move an app, and trigger it from the dashboard, GitHub Actions or the Hub." },
  { icon: "🔗", title: "Domain Management", desc: "Reverse proxy configs with SSL, external URL backends, wildcard domains, WebSocket-ready proxying, an optional behind-Cloudflare real IP, gzip, rate limiting, security headers, and custom timeouts." },
  { icon: "🖥️", title: "Processes", desc: "List every PM2 app with status, CPU, memory, uptime and restart count, and start, stop or restart it. Easy DevOps does not install PM2; it reports when it is missing." },
  { icon: "☁️", title: "Hub", desc: "Pair a server over an outbound connection — no inbound port. Per-permission control is enforced on the server, and process control, deployments, domains and certificates can be granted one action at a time." },
  { icon: "🔔", title: "Notifications", desc: "Named Discord and Telegram channels configured once and assigned per domain per event type. State-aware dispatch prevents spam — alerts fire only on status changes. Recovery notifications sent when services come back online." },
  { icon: "📦", title: "Node.js Manager", desc: "Switch Node.js versions via nvm or nvm-windows, with the available versions fetched live. Install/uninstall global npm packages. Update npm automatically." },
  { icon: "📋", title: "Log Viewer", desc: "Stream nginx error.log and access.log in real time via Socket.io. Toggle between logs, auto-scroll, pause/resume, and colour-coded output." },
  { icon: "💾", title: "SQLite Storage", desc: "Persistent configuration stored in a single SQLite database file in your user directory (ProgramData in Windows Server mode). Survives npm updates. No separate database server required." },
  { icon: "🛡️", title: "Bootstrap Installer", desc: "Release-pinned installer bundles verify their helper files and fail closed when a reviewed Node runtime manager is missing. They register the global command without downloading mutable scripts." },
  { icon: "✨", title: "Themed Dashboard", desc: "Dark and light modes with 5 accent colors (teal, violet, amber, rose, cyan). Settings persist in localStorage." },
  { icon: "🔄", title: "Real-time Updates", desc: "Socket.io powered live updates: nginx status every 5 s, domain health badges every 60 s, cert expiry on connect and every 12 hours." },
];

export default function FeaturesPage() {
  return (
    <DocPage
      section="Getting Started"
      title="Features"
      description="Everything you need to manage a production web server from one tool."
    >

      <div className="max-w-5xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5 mb-12">
        {features.map((f, i) => (
          <FeatureCard key={i} {...f} />
        ))}
      </div>

      <h2 id="notifications" className="text-xl font-bold mt-10 mb-4 text-foreground">Notifications</h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Easy DevOps can send alerts to Discord and Telegram when something goes wrong — and again when it recovers.
        Channels are registered once in <strong className="text-foreground">Settings → Notifications</strong> and then assigned to domains per event type.
      </p>
      <ul className="list-disc list-inside text-sm text-muted leading-[2] mb-6 space-y-1">
        <li><strong className="text-foreground">Named channel registry</strong> — each Discord webhook or Telegram bot gets a name and UUID. Edit or delete from the Notifications tab without touching domain configs.</li>
        <li><strong className="text-foreground">Per-domain assignment</strong> — open a domain and expand the Notifications section. Independently toggle <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">cert_expiry</code> and <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">domain_health</code>, and check which channels receive each event.</li>
        <li><strong className="text-foreground">Global nginx_down</strong> — not tied to any single domain. Fires when nginx stops running. Routes to the union of all channels configured across all domains.</li>
        <li><strong className="text-foreground">Deduplication</strong> — the state machine only fires on transitions: <em>up → down</em> sends an alert; <em>still down</em> is silent; <em>down → up</em> sends a recovery notification.</li>
        <li><strong className="text-foreground">Discord role mentions</strong> — add a message prefix (e.g. <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">&lt;@&amp;RoleId&gt;</code>) to a Discord channel. It is sent as the webhook <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">content</code> field so Discord resolves the mention correctly.</li>
        <li><strong className="text-foreground">Test button</strong> — send a live test notification from the channel list without waiting for a real event.</li>
      </ul>

      <h2 id="domain-configuration" className="text-xl font-bold mt-10 mb-4 text-foreground">Domain Configuration Options</h2>
      <ul className="list-disc list-inside text-sm text-muted leading-[2] mb-4 space-y-1">
        <li><strong className="text-foreground">Backend:</strong> local host:port (<code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">127.0.0.1:3000</code>) or full external URL (<code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">https://app.vercel.app</code>)</li>
        <li><strong className="text-foreground">Wildcard domain</strong> (<code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">*.example.com</code>) — auto-enforces DNS-01 SSL validation</li>
        <li><strong className="text-foreground">SSL/HTTPS</strong> with certificate management</li>
        <li><strong className="text-foreground">WebSocket-ready proxying</strong> on every domain, with an unbuffered <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">/socket.io/</code> path</li>
        <li><strong className="text-foreground">Gzip compression</strong></li>
        <li><strong className="text-foreground">Rate limiting</strong> (requests/second + burst)</li>
        <li><strong className="text-foreground">Security headers</strong> (X-Frame-Options, etc.)</li>
        <li><strong className="text-foreground">Custom timeout</strong> and body size limits</li>
        <li><strong className="text-foreground">Domain-specific access logs</strong></li>
        <li><strong className="text-foreground">Per-domain notification config</strong> — choose which channels receive cert_expiry and domain_health alerts for each domain individually</li>
      </ul>

      <h2 id="websockets-cloudflare" className="text-xl font-bold mt-10 mb-4 text-foreground">WebSockets and Cloudflare{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-sm text-muted leading-relaxed mb-4">
        Every proxied domain is WebSocket-ready: its generated config sends the upgrade headers, a single
        shared map decides the <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">Connection</code> value,
        and <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">/socket.io/</code> is proxied
        unbuffered with long idle timeouts. Ordinary HTTP keeps its configured timeout and upstream keep-alive.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-4">
        A domain whose traffic goes through Cloudflare has a <strong className="text-foreground">Behind Cloudflare</strong> option.
        Turning it on makes nginx trust <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">CF-Connecting-IP</code>
        from Cloudflare&apos;s published ranges, so logs and per-IP limits see the visitor instead of the edge. It is off by default.
        It does not hide your origin: the application behind nginx must trust exactly one proxy (for the Hub,
        <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">TRUST_PROXY=1</code>), and ports
        80/443 must be limited to Cloudflare&apos;s ranges at the firewall to close direct access.
      </p>
      <p className="text-sm text-muted leading-relaxed mb-10">
        The map file, the exact headers, how to refresh the ranges and what the option does and does not protect are in{" "}
        <a
          href="https://github.com/omar00050/Easy-DevOps/blob/main/docs/nginx-websocket-cloudflare.md"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline font-medium"
        >
          nginx: WebSocket proxying and Cloudflare real IP
        </a>.
      </p>

      <DocsPagination
        prev={{ title: "Overview", href: "/docs/overview", section: "Getting Started" }}
        next={{ title: "Installation", href: "/docs/installation", section: "Getting Started" }}
      />
    </DocPage>
  );
}

function FeatureCard({ icon, title, desc, badge }: { icon: string; title: string; desc: string; badge?: boolean }) {
  return (
    <div className="bg-surface border border-border rounded-2xl p-6 relative overflow-hidden transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/[0.08] hover:-translate-y-[3px] group">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="w-11 h-11 rounded-xl bg-primary/[0.12] border border-primary/[0.15] flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform duration-200">
        {icon}
      </div>
      <h3 className="text-sm font-bold mb-2">{title}{badge ? <>{" "}<VersionBadge kind="added" version="1.4.0" /></> : null}</h3>
      <p className="text-[13px] text-muted leading-relaxed">{desc}</p>
    </div>
  );
}
