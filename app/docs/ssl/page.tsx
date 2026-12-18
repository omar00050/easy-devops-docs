import type { Metadata } from "next";
import DocsPagination from "@/components/DocsPagination";
import CodeBlock from "@/components/CodeBlock";
import DocPage from "@/components/DocPage";
import VersionBadge from "@/components/VersionBadge";

export const metadata: Metadata = {
  title: "SSL Manager",
  description:
    "Issue and manage Let's Encrypt SSL certificates with Easy DevOps. HTTP-01, DNS-01 and wildcard certificates via acme-client, port 80 and 443 challenges, Cloudflare Always Use HTTPS and SSL modes, renewal alerts, served certificates, conflicting server names, unmanaged certificates, backslash paths, one-click challenge fixes and safe deletion.",
  keywords: ["SSL management", "Let's Encrypt CLI", "acme-client", "HTTP-01", "DNS-01", "wildcard SSL", "preflight", "issuance stages", "free SSL certificates", "SSL certificate automation", "easy SSL", "Cloudflare Always Use HTTPS", "Cloudflare 520 521 522 525", "Cloudflare Flexible redirect loop", "challenge on port 443", "catch-all challenge", "conflicting server names", "nginx file does not match settings", "backslash certificate paths", "unmanaged certificates", "Take over with Easy DevOps", "renewal alerts", "served certificate", "delete certificate in use", "cert-backups"],
  alternates: { canonical: "/docs/ssl" },
  openGraph: {
    type: "article",
    url: "/docs/ssl",
    siteName: "Easy DevOps",
    title: "SSL Manager",
    description:
      "Issue and renew Let's Encrypt certificates — HTTP-01, DNS-01 and wildcard — via acme-client, no certbot needed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SSL Manager",
    description:
      "Issue and renew Let's Encrypt certificates — HTTP-01, DNS-01 and wildcard — via acme-client, no certbot needed.",
  },
};

const C = "font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded";

export default function SSLPage() {
  return (
    <DocPage
      section="Using the CLI"
      title="SSL Manager"
      description={
        <>
          Easy DevOps issues Let&apos;s Encrypt certificates using the pure Node.js <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">acme-client</code> library — no certbot binary needed.
        </>
      }
    >

      <h2 id="challenge-methods" className="text-xl font-bold mt-10 mb-4 text-foreground">Challenge Methods</h2>

      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Method</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">How it works</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Best for</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><MethodBadge color="green">HTTP-01</MethodBadge></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">nginx keeps running. Every port-80 server block proxies <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">/.well-known/acme-challenge/</code> to a loopback listener Easy DevOps starts on <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">acmeChallengePort</code> (8089 by default); only a graceful reload is used. Standalone mode — which stops nginx and always restores it — is the fallback for a machine where nginx is not installed or not running, or an explicit setting.</td>
            <td className="py-3 px-4 text-muted text-xs">Standard single domains and SAN certs (fastest)</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><MethodBadge color="blue">DNS-01</MethodBadge></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">You add a <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">_acme-challenge</code> TXT record to your DNS provider; Easy DevOps waits for propagation, then confirms.</td>
            <td className="py-3 px-4 text-muted text-xs">Wildcard certs (<code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">*.example.com</code>) and domains behind a firewall</td>
          </tr>
        </tbody>
      </table>

      <div className="bg-yellow-500/8 border border-yellow-500/20 rounded-lg p-4 text-sm text-muted mb-10 dark:bg-yellow-500/8 dark:border-yellow-500/20">
        💡 <strong className="text-foreground">Wildcard certificates</strong> (<code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">*.example.com</code>) <strong className="text-foreground">require DNS-01</strong>. HTTP-01 issuance for a wildcard is refused.
      </div>

      <h2 id="preflight" className="text-xl font-bold mt-10 mb-4 text-foreground">Preflight{" "}<VersionBadge kind="added" version="1.4.0" />{" "}<VersionBadge kind="changed" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Before a certificate request reaches Let&apos;s Encrypt, Easy DevOps checks that the issuance can actually
        succeed. This is not a formality: a failed validation counts against Let&apos;s Encrypt&apos;s rate limits, and
        a domain whose DNS does not point here yet would spend one every time someone pressed the button.
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Checked</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What it proves</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">DNS</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">Every name — including <code className={C}>www</code> when chosen — resolves to an A or AAAA address. A name with no record, or a lookup failure, stops here with the record to add.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">IPv6</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">An AAAA record that points somewhere else is caught before validation: Let&apos;s Encrypt would try it and fail. Reported as <code className={C}>skipped</code> for DNS-01 and standalone.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">HTTP path</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">A throwaway token is served and fetched back through nginx, on this machine, at the address nginx actually listens on. It follows one redirect to HTTPS and also checks this server&apos;s own port 443, so Cloudflare &quot;Always Use HTTPS&quot; works. A redirect, a proxy interception or a missing challenge location is named. Reported as <code className={C}>skipped</code> for DNS-01 and standalone (which binds port 80 itself).</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Cloudflare</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">A proxied name is recognised, so the later HTTPS check compares what this server&apos;s nginx serves locally rather than asking the public edge. &quot;Always Use HTTPS&quot; is supported since 1.4.10 because the challenge is also served on port 443.</td></tr>
        </tbody>
      </table>
      <p className="text-muted text-sm leading-relaxed mb-4">
        A failure stops the operation before the account or the order exists. The result names the{" "}
        <code className={C}>preflight</code> step, the real cause and a one-line fix — for example the exact A record
        to create, or a note that port 80 is firewalled. Nothing was requested, so no rate limit was spent.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-4">
        The checks come back with the answer. Every issue, renew and renew-all response carries a{" "}
        <code className={C}>preflight</code> array of <code className={C}>{`{ id, status, message, fix }`}</code> —
        on success as well as failure — so the page lists each check and its one-line fix. It is{" "}
        <code className={C}>null</code> only when the request stopped before the checks ran, such as a missing
        ACME email.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-10">
        After the files are written, HTTPS is verified by connecting to this server&apos;s own nginx on{" "}
        <code className={C}>127.0.0.1:443</code> with the domain&apos;s name and comparing the certificate it
        serves with the file on disk (X509 fingerprint). That works behind Cloudflare too, because it asks this
        server, not the edge. A renewal succeeds only when the issuer succeeded, nginx reloaded, and this check
        passed; otherwise the files stay on disk, the result says{" "}
        <code className={C}>served certificate</code> with the reason, and the next run retries.
      </p>

      <h2 id="challenge-443" className="text-xl font-bold mt-10 mb-4 text-foreground">The challenge on port 80 and 443{" "}<VersionBadge kind="added" version="1.4.10" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Let&apos;s Encrypt fetches the HTTP-01 challenge at{" "}
        <code className={C}>http://&lt;domain&gt;/.well-known/acme-challenge/&lt;token&gt;</code>. Every
        Easy DevOps port-80 server block routes that path to the local challenge listener on{" "}
        <code className={C}>acmeChallengePort</code> (8089 by default). Since 1.4.10{" "}
        <strong className="text-foreground">every port-443 server block does too</strong>, with{" "}
        <code className={C}>location ^~ /.well-known/acme-challenge/</code> so it wins over regex locations.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>
          <strong className="text-foreground">Cloudflare &quot;Always Use HTTPS&quot; is now supported.</strong>{" "}
          When the public port-80 request redirects to HTTPS, preflight follows that redirect once, and on
          renewal the challenge is answered on port 443 by nginx itself. You no longer need to turn the
          redirect off for the challenge path.
        </li>
        <li>
          <strong className="text-foreground">A redirected request that does not reach this server</strong>{" "}
          fails with:{" "}
          <code className={C}>
            a redirect sends Let&apos;s Encrypt to https://&lt;domain&gt;, and that does not reach this
            server&apos;s challenge (HTTP &lt;status&gt;)
          </code>
          . What to do: this server&apos;s port 443 does answer the challenge, so check what serves{" "}
          <code className={C}>https://&lt;domain&gt;</code> publicly (DNS, CDN or proxy setting), or turn off
          the HTTPS redirect for <code className={C}>/.well-known/acme-challenge/</code>.
        </li>
        <li>
          <strong className="text-foreground">This server&apos;s nginx answered but does not route the
          challenge</strong> is a different, specific failure:{" "}
          <code className={C}>
            this server&apos;s nginx answered but does not route the challenge for &lt;domain&gt; (config:
            &lt;file&gt;, reason: &lt;reason&gt;)
          </code>
          . The reason is one of <em>no challenge location</em>, <em>hand-edited</em>,{" "}
          <em>redirect or return before locations</em> or <em>no server block for this name</em>, and{" "}
          <code className={C}>config:</code> names the nginx file that answered (or{" "}
          <code className={C}>none: the default server answered</code>).
        </li>
      </ul>
      <p className="text-muted text-sm leading-relaxed mb-4">
        That failure comes with a <strong className="text-foreground">one-click fix</strong> in the dashboard
        (SSL page), the CLI and the Hub:
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-4">
        <li>It always shows the <strong className="text-foreground">diff</strong> first, and nothing is written until you confirm. In the CLI the diff is printed and you are asked; <code className={C}>--yes</code> applies it. From the Hub it is a preview followed by a confirmed apply.</li>
        <li>A managed, unmodified config is regenerated. A hand-edited config gets only the challenge location inserted as the first line inside each matching <code className={C}>server</code> block on 80 and 443; the rest of the file stays byte-identical.</li>
        <li>Applying it backs the file up first, writes it, tests with <code className={C}>nginx -t</code> and reloads. If the test fails the previous bytes are restored and nginx is not reloaded; if the test passes but the reload fails, the tested file stays and is tracked as &quot;Saved changes not applied yet&quot; (with a Reload button).</li>
        <li>API: <code className={C}>POST /api/ssl/fix-challenge/:domain</code> (without <code className={C}>confirm: true</code> it only previews). Hub: <code className={C}>hub:manageSSL {"{"} action: &quot;fixChallenge&quot;, domain, confirm {"}"}</code>.</li>
      </ul>
      <p className="text-muted text-sm leading-relaxed mb-10">
        The older message <code className={C}>Cloudflare &apos;Always Use HTTPS&apos; or a redirect sends
        Let&apos;s Encrypt to https for &lt;domain&gt;</code> still appears when there is no domain server
        block yet (a first issuance) or the redirect itself is what stops the challenge. The fix it prints is
        to turn off that redirect for the domain until the first certificate exists.
      </p>

      <h2 id="unknown-domains" className="text-xl font-bold mt-10 mb-4 text-foreground">Reject unknown domains and Cloudflare{" "}<VersionBadge kind="added" version="1.4.10" />{" "}<VersionBadge kind="changed" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        When &quot;Reject unknown domains&quot; is on, the generated catch-all{" "}
        <code className={C}>00-easy-devops-catchall.conf</code> is the default server on ports 80 and
        443. It now keeps the Let&apos;s Encrypt challenge path open on both ports:{" "}
        <code className={C}>location ^~ /.well-known/acme-challenge/</code> forwards to the loopback
        challenge listener on <code className={C}>acmeChallengePort</code> (8089 by default), exactly
        like a domain block, before the <code className={C}>return 444</code> / TLS reject rules. A
        new domain behind Cloudflare can therefore be added and get its first certificate even
        before its own config exists. An existing enabled catch-all is upgraded once per package
        version at daemon start (backup, write, <code className={C}>nginx -t</code>, reload; restore on
        failed test, pending on failed reload).
      </p>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Preflight recognises Cloudflare&apos;s origin error codes and names them instead of claiming
        &quot;another server answers&quot;:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Code</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Meaning</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What to do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 font-mono text-xs text-primary">520</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">No or empty response: the origin closed the connection before answering (often the old catch-all closing the challenge path).</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Make sure the catch-all challenge location is in place (upgrade or turn reject-unknown on again), or add the domain config first.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 font-mono text-xs text-primary">521</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Origin refused the connection / is down.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Start nginx and check that it listens on port 80 (and 443).</td>
          </tr>
          <tr>
            <td className="py-3 px-4 font-mono text-xs text-primary">522</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Connection to the origin timed out.</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Check the firewall and that port 80 is reachable from Cloudflare.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 font-mono text-xs text-primary">525</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">TLS handshake with the origin failed; the catch-all rejects TLS for unknown names (<code className={C}>ssl_reject_handshake</code>).</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Use the HTTP-01 challenge on port 80 (turn off Cloudflare &quot;Always Use HTTPS&quot; while issuing), or add the domain&apos;s config first.</td>
          </tr>
        </tbody>
      </table>

      <h2 id="cloudflare-ssl" className="text-xl font-bold mt-10 mb-4 text-foreground">Cloudflare SSL modes and the redirect loop{" "}<VersionBadge kind="added" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        When a domain is saved with <code className={C}>behindCloudflare: true</code> and the HTTP →
        HTTPS redirect on, the save succeeds but the API response carries a non-fatal{" "}
        <code className={C}>warnings</code> entry with <code className={C}>code: &quot;cloudflare_redirect_loop&quot;</code>:{" "}
        &quot;This domain is behind Cloudflare with the HTTP → HTTPS redirect on. If Cloudflare&apos;s
        SSL/TLS mode is Flexible the redirect loops.&quot; The fix it gives is to set Cloudflare
        SSL/TLS encryption mode to <strong className="text-foreground">Full (strict)</strong>. The
        CLI prints the same warning, and the domain form shows it before saving.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-10">
        The cause: <strong className="text-foreground">Flexible</strong> terminates TLS at Cloudflare
        and talks plain HTTP to this server, while nginx redirects HTTP to HTTPS — a loop.{" "}
        <strong className="text-foreground">Full</strong> talks HTTPS to the origin but does not verify
        its certificate; <strong className="text-foreground">Full (strict)</strong> verifies it, which
        is what a valid Easy DevOps certificate expects.
      </p>

      <h2 id="conflicts" className="text-xl font-bold mt-10 mb-4 text-foreground">Conflicting server names and legacy configs{" "}<VersionBadge kind="added" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        nginx uses the first loaded <code className={C}>server_name</code> for an address and port; a
        later file defining the same name is ignored and <code className={C}>nginx -t</code> only
        warns (<code className={C}>conflicting server name</code>). Warnings never fail the config test
        and are shown separately as &quot;nginx accepted the configuration with N warnings: …&quot;.
        Old certbot files or other hand-written configs with the same name as a managed domain are the
        usual cause.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-4">
        <code className={C}>ezz nginx conflicts</code> (API <code className={C}>GET /api/nginx/conflicts</code>,
        dashboard panel) lists every conflict with the winning file and each definition marked
        managed, hand-edited or legacy. To resolve a legacy duplicate:
      </p>
      <CodeBlock lang="bash" filename="terminal">{`ezz nginx conflicts
ezz nginx conflicts resolve example.com /path/to/old-certbot.conf --confirm`}</CodeBlock>
      <p className="text-muted text-sm leading-relaxed mb-10">
        Only a non-winning legacy duplicate can be moved: it goes to{" "}
        <code className={C}>&lt;nginxDir&gt;/conf/easy-devops-backup/&lt;YYYY-MM-DD&gt;/&lt;filename&gt;</code>{" "}
        (never deleted), then nginx is tested and reloaded. A failed test or reload puts the file back
        byte for byte and reports <code className={C}>restored</code>. A managed duplicate is refused
        with <code className={C}>not_legacy</code> — edit or delete that domain in Easy DevOps instead.
      </p>

      <h2 id="config-mismatch" className="text-xl font-bold mt-10 mb-4 text-foreground">When the nginx file does not match settings{" "}<VersionBadge kind="added" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Easy DevOps compares a managed domain config file with the config it would build from the
        stored domain settings. The status carries <code className={C}>matchesSettings</code>,{" "}
        <code className={C}>matches</code> (<code className={C}>ok</code>,{" "}
        <code className={C}>out-of-step</code>, <code className={C}>hand-edited</code> or{" "}
        <code className={C}>missing</code>), a unified <code className={C}>diff</code> and a{" "}
        <code className={C}>reason</code>. When they differ the dashboard and API show{" "}
        <strong className="text-foreground">The nginx file does not match this domain&apos;s
        settings</strong> with the diff and a <strong className="text-foreground">Rewrite from
        settings</strong> action.
      </p>
      <CodeBlock lang="bash" filename="terminal">{`ezz domains list                 # marks a file that does not match settings
ezz domains rewrite example.com  # backup, write, nginx -t, reload`}</CodeBlock>
      <p className="text-muted text-sm leading-relaxed mb-10">
        API: <code className={C}>POST /api/domains/:name/rewrite-config</code>; Hub:{" "}
        <code className={C}>hub:manageDomain {"{"} action: &quot;rewrite&quot; {"}"}</code> (needs{" "}
        <code className={C}>domains.edit</code> and <code className={C}>nginx.reload</code>). The
        rewrite backs up, writes, runs <code className={C}>nginx -t</code> and reloads; a failed test
        restores the previous bytes, and a failed reload keeps the tested change and marks it pending
        as &quot;Saved changes not applied yet&quot;. A hand-edited file is refused unless you confirm
        or pass <code className={C}>--overwrite</code> (the manual version is backed up first).
      </p>

      <h2 id="backslash-paths" className="text-xl font-bold mt-10 mb-4 text-foreground">Backslash certificate paths{" "}<VersionBadge kind="added" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        On Windows, nginx accepts forward slashes in certificate paths; backslashes are treated as
        escapes by nginx&apos;s config parser. Easy DevOps now computes the warning from the{" "}
        <strong className="text-foreground">real nginx file text</strong>, never from stored
        settings: a file with forward slashes does not warn even if old settings still contain
        backslashes. The warning appears in the dashboard and as{" "}
        <code className={C}>ezz domains list</code> (&quot;nginx file has backslash certificate
        paths — save the domain to rewrite it with forward slashes&quot;).
      </p>
      <ul className="list-disc pl-5 space-y-2 text-muted text-sm leading-relaxed mb-6">
        <li>Stored <code className={C}>ssl.certPath</code> and <code className={C}>ssl.keyPath</code> are
          normalised to forward slashes on every create or update (dashboard, CLI, Hub) and existing
          stored settings are normalised on update and <code className={C}>ezz service repair</code> —
          database only, nginx files are not touched when already correct.</li>
        <li>Active managed nginx files that really contain backslash certificate directives are
          converted through the shared pipeline on Windows: backup, write, <code className={C}>nginx -t</code>,
          reload; a failed test restores the file byte for byte, a failed reload keeps the converted
          file pending. Disabled files are listed only, and hand-edited files are reported only.</li>
        <li>The conversion runs in the post-update migration; saving the domain again also rewrites
          its config with forward slashes.</li>
      </ul>

      <h2 id="access-denied" className="text-xl font-bold mt-10 mb-4 text-foreground">Access denied when reloading nginx (Windows Server){" "}<VersionBadge kind="added" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        On Windows, nginx is signalled through a named kernel event. If nginx was started by your
        account from the Startup folder or as SYSTEM, the Easy DevOps service account cannot open
        that object and nginx answers{" "}
        <code className={C}>OpenEvent(...) failed (5: Access is denied)</code>. The reload result
        names the real cause: nginx is owned by that account, not the service, so it cannot be
        signalled. The fix is to turn on Settings → Service → &quot;nginx is managed by the
        service&quot; and run the one-click owner fix (<code className={C}>ezz nginx owner-fix --confirm</code>{" "}
        from an Administrator PowerShell) — it stops nginx briefly, moves it under the service and
        starts it there, restoring the previous state on failure.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-10">
        A renewal whose reload fails this way reports the cause and never claims &quot;nginx may not
        have reloaded&quot;. Renewal success still requires the served certificate to be the new one,
        and <code className={C}>ezz nginx status</code> / <code className={C}>ezz service status</code>{" "}
        show <code className={C}>Nginx owner: …</code> plus any leftover Startup entries.{" "}
        <code className={C}>ezz nginx startup-cleanup --confirm</code> moves those Startup entries to{" "}
        <code className={C}>&lt;dataDir&gt;/nginx-backups/startup/&lt;YYYY-MM-DD&gt;/</code> (never
        deletes) and disables matching tasks/services after exporting their config.
      </p>

      <h2 id="stages" className="text-xl font-bold mt-10 mb-4 text-foreground">Live stages{" "}<VersionBadge kind="added" version="1.4.0" />{" "}<VersionBadge kind="changed" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Issuing or renewing a certificate reports every stage as it happens, in the dashboard, the CLI and the Hub.
        They are the same nine stages everywhere, in order:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">#</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Stage</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What happens</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">1</td><td className="py-3 px-4 font-mono text-xs text-primary">preflight</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">The checks above. A failure ends here and nothing is requested.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">2</td><td className="py-3 px-4 font-mono text-xs text-primary">account and order</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">The ACME account is loaded and the order created.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">3</td><td className="py-3 px-4 font-mono text-xs text-primary">challenge ready</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">The token is being served: through nginx for HTTP-01, or the TXT record you add for DNS-01.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">4</td><td className="py-3 px-4 font-mono text-xs text-primary">waiting for validation</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">Let&apos;s Encrypt is fetching it. This stage is re-sent with elapsed time, so a slow validation is visibly slow rather than stuck.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">5</td><td className="py-3 px-4 font-mono text-xs text-primary">certificate received</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">The signed certificate came back.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">6</td><td className="py-3 px-4 font-mono text-xs text-primary">files written</td><td className="py-3 px-4 text-muted text-xs leading-relaxed"><code className={C}>fullchain.pem</code> and <code className={C}>privkey.pem</code> are on disk.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">7</td><td className="py-3 px-4 font-mono text-xs text-primary">nginx config test</td><td className="py-3 px-4 text-muted text-xs leading-relaxed"><code className={C}>nginx -t</code> with the new paths. Reported as <code className={C}>skipped</code> for DNS-01 and standalone.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">8</td><td className="py-3 px-4 font-mono text-xs text-primary">nginx reload</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">A graceful reload, so the new certificate is the one being served. Also <code className={C}>skipped</code> for DNS-01 and standalone.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 font-mono text-xs text-muted">9</td><td className="py-3 px-4 font-mono text-xs text-primary">https verified</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">This server&apos;s own nginx on <code className={C}>127.0.0.1:443</code> serves the new certificate (X509 fingerprint matches the file). Works behind Cloudflare too, because it asks this server, not the edge.</td></tr>
        </tbody>
      </table>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li><strong className="text-foreground">Every stage has an outcome</strong> — <code className={C}>running</code>, then <code className={C}>ok</code>, <code className={C}>failed</code> or <code className={C}>skipped</code> — with elapsed time and a short detail.</li>
        <li><strong className="text-foreground">Stages stay in order.</strong> Before a stage is reported, earlier stages still running are closed as <code className={C}>ok</code>; an earlier stage can never be reported running after a later stage finished, and throttled events leave in stage order. The dashboard applies the same invariant and shows final states in order. <code className={C}>challenge ready</code> is reported ok even when acme-client accepts a cached valid authorization and skips the challenge callback (with <code className={C}>waiting for validation</code> reported ok with it).</li>
        <li><strong className="text-foreground">A detail never contains a secret</strong> — PEM blocks are stripped and the text is capped at 300 characters. Certificate paths and key material are never in an event.</li>
        <li><strong className="text-foreground">Stages are not replayed.</strong> A tab opened mid-issuance waits for the next stage; it is not shown a stale &quot;waiting for validation&quot;.</li>
        <li><strong className="text-foreground">The operation is bounded at five minutes.</strong> A stage that runs out of time fails, naming the stage, instead of leaving the request open.</li>
      </ul>
      <p className="text-muted text-sm leading-relaxed mb-10">
        Linking a domain that issues a certificate reports the same list, and the link dialog shows it live:{" "}
        <code className={C}>domain</code>, then the certificate stages, then <code className={C}>https</code> (switch
        the domain to the new certificate), <code className={C}>nginx config test</code>,{" "}
        <code className={C}>nginx reload</code> and <code className={C}>https verified</code>. A link that reuses an
        existing certificate skips the issuer stages; a link with SSL off reports{" "}
        <code className={C}>https: skipped</code> and still tests and reloads nginx. A failed link is reported once,
        with its cause and what to do next.
      </p>

      <h2 id="automatic-renewal" className="text-xl font-bold mt-10 mb-4 text-foreground">Automatic Renewal{" "}<VersionBadge kind="added" version="1.4.0" />{" "}<VersionBadge kind="changed" version="1.4.10" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">The background service (<code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">ezz service install</code>) renews certificates on its own, so nothing has to be open. Without the service, the same job runs while the dashboard is open.</p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li><strong className="text-foreground">HTTP-01 certificates are renewed 7 days before they expire by default.</strong> The window stays 7 days and can be set from 1 to 30 days in Settings, in the dashboard or the CLI; a stored value such as 10 is honoured. Renewal can also be switched off.</li>
        <li><strong className="text-foreground">Automatic renewal never stops nginx.</strong> Whenever nginx is running, an unattended renewal uses proxy mode (with the challenge on port 80 and 443) whatever <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">sslChallengeMode</code> says, and it never falls back to standalone. If that cannot work, the error says: <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">automatic renewal does not stop nginx; renew by hand (SSL page → Renew, confirm the brief stop) or fix: &lt;the preflight fix&gt;</code>. If nginx is not running there is nothing to stop, so standalone is allowed.</li>
        <li><strong className="text-foreground">Manual issuance or renewal asks before a brief stop.</strong> If standalone is the only way while nginx is running, the dashboard asks &quot;Stop nginx for a few seconds?&quot; (default No); the CLI asks the same question — <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">--yes</code> does <strong className="text-foreground">not</strong> answer it, <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">--allow-stop</code> does; the API needs <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">allowStop: true</code>. Without that confirmation the answer is <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">409 needs_stop_confirmation</code> with the reason and fix, and nginx is not touched.</li>
        <li><strong className="text-foreground">A renewal keeps the certificate&apos;s names.</strong> One issued with <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">www</code> is renewed with <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">www</code>.</li>
        <li><strong className="text-foreground">DNS-01 certificates (every wildcard) are not renewed automatically.</strong> They need a TXT record you add at your DNS provider. They keep getting the expiry warning, which says a manual renewal is needed.</li>
        <li><strong className="text-foreground">Certificates no enabled domain or active nginx file uses are left alone,</strong> so a leftover cannot spend Let&apos;s Encrypt&apos;s failure budget. Renewing one by hand returns immediately with <code className={C}>skipped: &quot;unused&quot;</code>, <code className={C}>notUsed: true</code> and the message <code className={C}>not used: SSL is off for this domain (or no file uses it)</code> — a note, not a failure. <code className={C}>ezz ssl renew</code> exits 0 for it; <code className={C}>ezz ssl renew --all</code> prints it with <code className={C}>○</code>; automatic renewal sends no failure alert and clears an older failed state for it.</li>
        <li><strong className="text-foreground">A renewal succeeds only when the new certificate is actually served.</strong> The new files stay on disk even if nginx reload or the served-certificate check fails, and the next run retries. The job runs every 12 hours and once at every daemon start; a failed attempt is not retried sooner than <strong className="text-foreground">6 hours</strong> after the previous one, so a restart loop cannot burn Let&apos;s Encrypt&apos;s failed-validation budget.</li>
      </ul>

      <h3 id="renewal-alerts" className="text-base font-bold mt-8 mb-3 text-foreground">Renewal alerts and failing renewals{" "}<VersionBadge kind="added" version="1.4.10" /></h3>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-4">
        <li><strong className="text-foreground">Every failed automatic renewal notifies</strong> on the channels set for that domain&apos;s certificate-expiry event, and a successful renewal sends its own &quot;renewed&quot; notice.</li>
        <li><strong className="text-foreground">3 days or less left is urgent.</strong> The failure event carries <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">urgent: true</code> and <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">severity: &quot;danger&quot;</code>, and is sent on every run. Every other failed renewal also notifies on every run; the notification claim still stops duplicate sends within one run.</li>
        <li><strong className="text-foreground">You see failing renewals even without a notification channel.</strong> The dashboard shows a banner on Overview and SSL while any certificate is failing; <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">ezz ssl list</code> prints a <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">FAILING RENEWALS</code> section and marks the certificate <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">FAILING</code>; <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">ezz service status</code> prints <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">Certificate renewals: N failing — &lt;domain&gt;: &lt;reason&gt;</code>. The API list carries <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">renewal: {"{"} lastResult, lastError, failures, lastAttemptAt {"}"}</code> per certificate and <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">GET /api/ssl/failing-renewals</code>.</li>
        <li><strong className="text-foreground">Unused certificates are not failures.</strong> An automatic renewal run for a certificate no enabled domain or active nginx file uses skips it with <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">not used: SSL is off for this domain (or no file uses it)</code>, sends no failure alert and clears any earlier failure state for it. The dashboard and CLI show it as a note, not a failure.</li>
      </ul>

      <h3 id="served-certificate" className="text-base font-bold mt-8 mb-3 text-foreground">Stored expiry versus the served certificate{" "}<VersionBadge kind="added" version="1.4.10" />{" "}<VersionBadge kind="changed" version="1.4.11" /></h3>
      <p className="text-muted text-sm leading-relaxed mb-4">
        The stored expiry is the date inside the certificate file on disk. The <strong className="text-foreground">served certificate</strong> is
        what this server&apos;s own nginx presents right now on port 443 for that domain — a local TLS handshake with the
        domain&apos;s name, cached for 10 minutes. They can differ when nginx still serves an older certificate after a reload
        failed or was skipped. The SSL list and <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">ezz ssl list</code> then
        show &quot;served certificate expires on …&quot; next to the stored expiry. The API field is{" "}
        <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">served: {"{"} notAfter, fingerprintMatches {"}"}</code>{" "}
        (or <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">null</code> when nothing answers).
      </p>
      <p className="text-muted text-sm leading-relaxed mb-10">
        When the served certificate differs, it now explains the real cause in{" "}
        <code className={C}>served.reason</code> and <code className={C}>served.servingFile</code>, shown
        on the SSL page and in <code className={C}>ezz ssl list</code>:{" "}
        <code className={C}>no-https-server-block</code> (the domain&apos;s file has no port-443
        server block for the name; another file&apos;s certificate is served),{" "}
        <code className={C}>other-file-serves</code> (another file serves the name, with its path) or{" "}
        <code className={C}>fingerprint-differs</code> (the file serves the name but its certificate
        fingerprint does not match the file on disk).
      </p>

      <h3 id="renewal-state" className="text-base font-bold mt-8 mb-3 text-foreground">What each certificate&apos;s plan is</h3>
      <p className="text-muted text-sm leading-relaxed mb-4">
        <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">GET /api/ssl</code> reports a plan for every certificate, and the SSL page shows it next to the expiry badge:
      </p>
      <table className="w-full text-sm border-collapse mb-10">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Plan</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 font-mono text-xs text-green-500">auto</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">HTTP-01, used by an enabled domain, renewal switched on. Renewed in the background inside the window, with the last attempt recorded.</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 font-mono text-xs text-yellow-500">manual</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">Validated over DNS-01 (every wildcard). It needs a TXT record a person adds, so it is never renewed unattended; the expiry warning says so.</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 font-mono text-xs text-muted">unused</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">No enabled domain serves it. Left alone, so a leftover cannot spend the failure budget.</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 font-mono text-xs text-muted">off</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">The certificate would qualify, but <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">sslAutoRenew</code> is off. Only the expiry warning remains.</td>
          </tr>
        </tbody>
      </table>
      <table className="w-full text-sm border-collapse mb-10">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Setting</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Default</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">sslAutoRenew</code></td>
            <td className="py-3 px-4 text-muted">true</td>
            <td className="py-3 px-4 text-muted text-xs">Renew HTTP-01 certificates in the background.</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">sslAutoRenewDays</code></td>
            <td className="py-3 px-4 text-muted">7</td>
            <td className="py-3 px-4 text-muted text-xs">How many days before expiry to renew (1–30).</td>
          </tr>
        </tbody>
      </table>

      <h2 id="unmanaged" className="text-xl font-bold mt-10 mb-4 text-foreground">Unmanaged certificates and Take over{" "}<VersionBadge kind="added" version="1.4.11" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        A certificate used by an active nginx file but stored outside <code className={C}>sslDir</code> —
        for example <code className={C}>C:/certbot/live/example.com/…</code> — is not managed by Easy
        DevOps and is not renewed by it. Easy DevOps lists every one with its names, expiry, days
        left, <code className={C}>expired</code>, <code className={C}>nearExpiry</code> (14 days or
        less) and the files that use it:
      </p>
      <CodeBlock lang="bash" filename="terminal">{`ezz ssl unmanaged
ezz ssl list                       # also prints UNMANAGED CERTIFICATES with a warning
ezz ssl take-over C:/certbot/live/example.com/fullchain.pem --domain example.com --confirm`}</CodeBlock>
      <p className="text-muted text-sm leading-relaxed mb-4">
        The dashboard&apos;s Certificates page shows the same section with warnings. API:{" "}
        <code className={C}>GET /api/ssl/unmanaged</code>; the Hub receives the list as an additive{" "}
        <code className={C}>unmanaged</code> field in <code className={C}>ssl:certs</code>.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-10">
        <strong className="text-foreground">Take over with Easy DevOps</strong> (dashboard button,{" "}
        <code className={C}>ezz ssl take-over &lt;file|domain&gt; [--confirm] [--domain &lt;name&gt;]</code>,
        API <code className={C}>POST /api/ssl/unmanaged/take-over</code>, Hub{" "}
        <code className={C}>hub:manageSSL {"{"} action: &quot;takeOverUnmanaged&quot;, file, domain?, confirm {"}"}</code>)
        issues a managed certificate for the name through the normal issue path (preflight, HTTP-01
        or the domain&apos;s method), then points the nginx file&apos;s{" "}
        <code className={C}>ssl_certificate</code> and <code className={C}>ssl_certificate_key</code>{" "}
        at the managed files with backup, <code className={C}>nginx -t</code>, reload and restore on
        failure. An issuance failure changes nothing; a failed test restores the file; a passed test
        with a failed reload keeps the tested file and marks it pending (&quot;Saved changes not
        applied yet&quot;). It asks for confirmation first and <code className={C}>--yes</code> does
        not confirm it.
      </p>

      <h2 id="certificate-status" className="text-xl font-bold mt-10 mb-4 text-foreground">Certificate Status</h2>
      <table className="w-full text-sm border-collapse mb-10">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Status</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Badge</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Meaning</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Valid</td>
            <td className="py-3 px-4"><SSLBadge color="green">VALID</SSLBadge></td>
            <td className="py-3 px-4 text-muted text-xs">Expires in more than 30 days.</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Expiring</td>
            <td className="py-3 px-4"><SSLBadge color="yellow">EXPIRING</SSLBadge></td>
            <td className="py-3 px-4 text-muted text-xs">Fewer than 30 days remain. Renewal is in the window if automatic renewal covers it.</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Expired</td>
            <td className="py-3 px-4"><SSLBadge color="red">EXPIRED</SSLBadge></td>
            <td className="py-3 px-4 text-muted text-xs">Already past its expiry. The list shows the days overdue rather than clamping it to zero.</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Not issued yet</td>
            <td className="py-3 px-4"><SSLBadge color="muted">NOT ISSUED YET</SSLBadge></td>
            <td className="py-3 px-4 text-muted text-xs">The certificate folder exists but no certificate was ever written — what a failed first issuance leaves. There is no date to show, and it is not an error.</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Unreadable</td>
            <td className="py-3 px-4"><SSLBadge color="red">UNREADABLE</SSLBadge></td>
            <td className="py-3 px-4 text-muted text-xs"><code className={C}>fullchain.pem</code> exists but neither Node nor openssl can parse it. A leftover or broken folder — Delete it here.</td>
          </tr>
        </tbody>
      </table>

      <h2 id="suggestion" className="text-xl font-bold mt-10 mb-4 text-foreground">Certificate suggestion{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Adding a domain with SSL off does not make you retype a certificate path. The form asks the
        dashboard for a suggestion and shows the certificate it found, with the match it used:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Match</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Why it was chosen</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 font-mono text-xs text-primary">exact</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">The certificate directory is named after the domain — how every certificate issued here is stored.</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 font-mono text-xs text-primary">san</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">One of the certificate&apos;s names is the domain itself (for example a certificate issued for <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">example.com</code> that lists <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">api.example.com</code>).</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 font-mono text-xs text-primary">wildcard</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">A name like <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">*.example.com</code> covers the domain — exactly one label, because it does not cover <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">a.b.example.com</code>.</td>
          </tr>
        </tbody>
      </table>
      <p className="text-muted text-sm leading-relaxed mb-10">
        Exact beats SAN beats wildcard, and among wildcards the most specific suffix wins. A
        certificate that cannot be read is never suggested. The suggestion is a form value only: the
        paths are written when you save the domain. The lookup is{" "}
        <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">GET /api/domains/:name/ssl-suggestion</code>.
      </p>

      <h2 id="deletion" className="text-xl font-bold mt-10 mb-4 text-foreground">Deleting a certificate{" "}<VersionBadge kind="added" version="1.4.0" />{" "}<VersionBadge kind="changed" version="1.4.10" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Easy DevOps deletes only the files it recorded for that certificate, never a folder it did not create or a
        file it does not recognise. Before deleting anything it writes a{" "}
        <strong className="text-foreground">verified backup</strong> of the certificate directory under{" "}
        <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">&lt;dataDir&gt;/cert-backups/&lt;domain&gt;/&lt;stamp&gt;/</code>{" "}
        (private keys restricted to 0600). Every copied file is re-read and hashed; if any copy does not verify, the
        error is <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">The backup of &lt;file&gt; did not verify.</code>{" "}
        and nothing is deleted.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-4">
        A certificate still used by an enabled domain (or referenced by an nginx config) is not deleted by default.
        The refusal carries <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">code: &quot;cert_in_use&quot;</code>{" "}
        with <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">usedBy</code>,{" "}
        <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">domains</code>,{" "}
        <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">choices: [&quot;renew&quot;, &quot;replace&quot;, &quot;remove-https&quot;]</code>{" "}
        and the config files and line numbers that reference it. You have three choices:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Choice</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="py-3 px-4 font-mono text-xs text-primary align-top">renew</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Renew the certificate and keep serving it. Usually what you want when the certificate still works.</td>
          </tr>
          <tr className="bg-primary/[0.015]">
            <td className="py-3 px-4 font-mono text-xs text-primary align-top">replace</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Point the domains that use it at another certificate instead. The replacement must exist and cover every affected domain name; otherwise the answer is <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">replacement_mismatch</code> and nothing changes. CLI: <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">--in-use replace --replacement &lt;certificate&gt;</code>.</td>
          </tr>
          <tr>
            <td className="py-3 px-4 font-mono text-xs text-primary align-top">remove-https</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed align-top">Disable HTTPS on the domains that use it, then delete the certificate. The sites keep serving over HTTP until you give them another certificate. CLI: <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">--in-use remove-https</code>.</td>
          </tr>
        </tbody>
      </table>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-10">
        <li><strong className="text-foreground">Replace and remove-https are one transaction.</strong> Every affected nginx config and the domains record are backed up first, then changed, regenerated, tested with <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">nginx -t</code> and reloaded; only then is the certificate deleted. If the test fails, the configs and the record are restored byte for byte, nginx is reloaded again, and the certificate is kept. If the test passes but the reload fails, the tested change stays pending (&quot;Saved changes not applied yet&quot;) and the certificate is kept.</li>
        <li><strong className="text-foreground">Hand-edited configs are refused.</strong> If a config that would be changed was edited by hand (or is not managed by Easy DevOps), the answer is <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">hand_edited</code>, nothing is changed and the certificate is kept. Edit the file by hand or restore a managed version, then try again.</li>
        <li><strong className="text-foreground">API:</strong> <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">DELETE /api/ssl/:domain</code> with <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">inUse</code> (<code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">refuse</code> default, <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">remove-https</code>, <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">replace</code>) and <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">replacement</code>. From the Hub the same action needs <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">ssl.delete</code>, plus <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">domains.edit</code> and <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">nginx.reload</code> for replace or remove-https.</li>
        <li><strong className="text-foreground">CLI:</strong> <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">ezz ssl delete &lt;domain&gt; --in-use=&lt;choice&gt;</code>. Without <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">--in-use</code> an in-use certificate is refused with the choices listed, and <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">--yes</code> does not imply one.</li>
      </ul>

      <h2 id="file-structure" className="text-xl font-bold mt-10 mb-4 text-foreground">Certificate File Structure</h2>
      <CodeBlock lang="text" filename="Certificate paths">{`{sslDir}/{domain}/fullchain.pem          ← Certificate chain
{sslDir}/{domain}/privkey.pem            ← Private key
{sslDir}/{domain}/ez-cert.json           ← How it was validated (proxy, standalone or DNS-01)
{sslDir}/.account/account.key            ← ACME account key (reused across issuances)
{sslDir}/_easy-devops-catchall/          ← Self-signed cert for the catch-all on old nginx only
<dataDir>/cert-backups/{domain}/{stamp}/ ← Verified backup written before every deletion`}</CodeBlock>
      <p className="text-xs text-muted mt-[-16px] mb-10"><strong className="text-foreground">Defaults:</strong> Linux <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">/etc/easy-devops/ssl/</code> · Windows <code className="font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded">C:\easy-devops\ssl\</code></p>

      <DocsPagination
        prev={{ title: "Command Reference", href: "/docs/commands", section: "Using the CLI" }}
        next={{ title: "Deployments", href: "/docs/deployments", section: "Using the CLI" }}
      />
    </DocPage>
  );
}

function MethodBadge({ color, children }: { color: string; children: React.ReactNode }) {
  const cls = color === "green"
    ? "bg-green-500/12 text-green-500 border-green-500/25"
    : "bg-blue-500/12 text-blue-500 border-blue-500/25";
  return <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-bold border rounded ${cls}`}>{children}</span>;
}

function SSLBadge({ color, children }: { color: string; children: React.ReactNode }) {
  const map: Record<string, string> = {
    green: "bg-green-500/12 text-green-500 border-green-500/25",
    yellow: "bg-yellow-500/12 text-yellow-500 border-yellow-500/25",
    red: "bg-red-500/12 text-red-500 border-red-500/25",
    muted: "bg-muted/10 text-muted border-border",
  };
  return <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-mono font-bold border rounded ${map[color]}`}>{children}</span>;
}
