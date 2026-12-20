import type { Metadata } from "next";
import DocsPagination from "@/components/DocsPagination";
import CodeBlock from "@/components/CodeBlock";
import DocPage from "@/components/DocPage";
import VersionBadge from "@/components/VersionBadge";

export const metadata: Metadata = {
  title: "Deployments",
  description:
    "Deploy a project from a git repository with Easy DevOps: built on the server, run under PM2, health-checked, rolled back automatically, and triggered from the dashboard or GitHub Actions. Ordered deploy steps and a runtime are set per app or in ez.json, and persistent paths keep a database, uploads and logs across deployments.",
  keywords: ["deploy from GitHub", "GitHub Actions deploy", "PM2 deployment", "ez.json", "deploy steps", "runtime", "Node.js presets", "persistent data", "persistent files", "SQLite deploy", "automatic rollback", "self-hosted CI/CD", "deploy hook", "Node.js deployment"],
  alternates: { canonical: "/docs/deployments" },
  openGraph: {
    type: "article",
    url: "/docs/deployments",
    siteName: "Easy DevOps",
    title: "Deployments",
    description:
      "Deploy from a git repository: PM2 releases, health checks, automatic rollback, ez.json and persistent data across deploys.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deployments",
    description:
      "Deploy from a git repository: PM2 releases, health checks, automatic rollback, ez.json and persistent data across deploys.",
  },
};

const C = "font-mono text-xs bg-primary/[0.08] text-primary px-1.5 py-0.5 rounded";

export default function DeploymentsPage() {
  return (
    <DocPage
      section="Using the CLI"
      title="Deployments"
      description="Put a project from a git repository on your server and keep it deployed. The code is fetched and built on the server, started under PM2, checked for health, and the previous release is kept one step away."
    >

      <h2 id="how-it-works" className="text-xl font-bold mt-10 mb-4 text-foreground">How a deployment runs{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <ol className="list-decimal pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li><strong className="text-foreground">Fetch</strong> — a fresh checkout into its own release folder. The running release is never built over.</li>
        <li><strong className="text-foreground">Settings</strong> — read from <code className={C}>ez.json</code>, then <code className={C}>package.json</code>, with anything you set on the app taking precedence.</li>
        <li><strong className="text-foreground">Pre hook → steps</strong> — the ordered steps run in the new folder, with the paths listed under <a href="#persistent-data" className="text-primary hover:underline">persistent data</a> linked in first. Install, build, migrate and custom steps run in list order; a disabled step is skipped.</li>
        <li><strong className="text-foreground">Switch</strong> — the old process is stopped and the new one started under PM2, as <code className={C}>ez-&lt;name&gt;</code>. A cluster app that is already running in cluster mode is reloaded instead, with no downtime.</li>
        <li><strong className="text-foreground">Health check</strong> — the app must answer on its port and stay online under PM2 before the deployment counts.</li>
        <li><strong className="text-foreground">Post hook</strong>, then old releases are pruned.</li>
      </ol>
      <div className="bg-yellow-500/8 border border-yellow-500/20 rounded-lg p-4 text-sm text-muted mb-6">
        💡 Nothing before the switch touches what is running, so <strong className="text-foreground">a broken build or a failed migration costs nothing</strong>. If the new release crashes at boot — it exits, PM2 restarts it, or the health check fails — the previous release is started again automatically and the run says why. The switch itself is a restart: the app is down for as long as it takes to start.
      </div>

      <h3 id="boot-crash" className="text-base font-bold mt-8 mb-3 text-foreground">When the new release does not start{" "}<VersionBadge kind="added" version="1.4.0" /></h3>
      <p className="text-muted text-sm leading-relaxed mb-4">
        A health check on its own can be fooled by a release that answers once and then crash-loops. So a release also has to <strong className="text-foreground">stay online under PM2</strong>: a process PM2 reports as errored or stopped, or one that keeps restarting over the confirmation window, fails the deployment even though a probe answered. In cluster mode every worker is watched, and one bad worker fails the release even when the others are healthy.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-4">
        When that happens the previous release is started again, and the failed run carries a <strong className="text-foreground">rollback report</strong>:
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-10">
        <li><strong className="text-foreground">Reason</strong> — for example <code className={C}>crashed at boot: restarting 3 times</code>, <code className={C}>crashed at boot: process is &quot;errored&quot; — it exited instead of listening on port 3000</code>, or <code className={C}>health check failed: …</code>.</li>
        <li><strong className="text-foreground">Whether the previous release came back</strong> — the run distinguishes &quot;rolled back to the previous release&quot; from &quot;the rollback also failed, the app may be down&quot;. There is nothing to roll back to on a first deployment, and automatic rollback can be switched off per app.</li>
        <li><strong className="text-foreground">The last lines of the new release&apos;s PM2 output</strong>, with every environment value on the app replaced by <code className={C}>***</code>. They are read <em>before</em> the rollback reuses the PM2 name, so they still belong to the release that failed.</li>
      </ul>

      <h2 id="runtime" className="text-xl font-bold mt-10 mb-4 text-foreground">Runtime and presets{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Every app records the runtime it runs on. <strong className="text-foreground">Node.js</strong> is the only
        one you can select today; Python, Go and a static site appear on the same card row, disabled and
        labelled <strong className="text-foreground">Coming soon</strong>, so the plan is visible rather than a
        field that silently does not exist. The runtime is stored on the app and in <code className={C}>ez.json</code>;
        cluster mode is available for <code className={C}>node</code> only.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Under the Node.js card, a <strong className="text-foreground">Preset</strong> fills in a starting set of
        commands:
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Preset</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Proposes</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Default Node app</td><td className="py-3 px-4 text-muted text-xs"><code className={C}>npm ci</code>, then <code className={C}>npm start</code></td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Next.js</td><td className="py-3 px-4 text-muted text-xs"><code className={C}>npm ci</code> and <code className={C}>npm run build</code>, then <code className={C}>npm start</code></td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">NestJS</td><td className="py-3 px-4 text-muted text-xs"><code className={C}>npm ci</code> and <code className={C}>npm run build</code>, then <code className={C}>node dist/main.js</code></td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Express / Fastify</td><td className="py-3 px-4 text-muted text-xs"><code className={C}>npm ci</code>, then <code className={C}>node server.js</code></td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Nuxt</td><td className="py-3 px-4 text-muted text-xs"><code className={C}>npm ci</code> and <code className={C}>npm run build</code>, then the Node server</td></tr>
        </tbody>
      </table>
      <p className="text-muted text-sm leading-relaxed mb-10">
        A preset only proposes commands. It asks before replacing anything you already wrote, and it never starts a
        deployment. Check the project&apos;s real start and build commands before relying on one — a preset is a
        starting point, not a detection.
      </p>

      <h2 id="steps" className="text-xl font-bold mt-10 mb-4 text-foreground">Steps{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        What a deployment runs is an ordered list of at most <strong className="text-foreground">five steps</strong>.
        Each one is a command line, a kind, and an on/off switch. It can be set on the app in the dashboard or in
        the Hub, or in <code className={C}>ez.json</code>.
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li><strong className="text-foreground">Kinds</strong> — <code className={C}>install</code>, <code className={C}>build</code>, <code className={C}>migrate</code> and <code className={C}>custom</code>. The first three keep their old behaviour (a migration still carries the forward-only warning); a custom step is just a command in the list.</li>
        <li><strong className="text-foreground">Order is the list.</strong> Drag a row, or use its move-up / move-down buttons — the buttons are the keyboard-accessible way and focus follows the moved row.</li>
        <li><strong className="text-foreground">Disable instead of deleting</strong> when you want to keep a command for later. A disabled step is skipped and the deployment log says so.</li>
        <li><strong className="text-foreground">A failure stops there.</strong> A non-zero exit aborts the deployment before the switch, so the running release is untouched. The run record&apos;s <code className={C}>step</code> is the kind, or <code className={C}>step N</code> (its 1-based position) for a custom step.</li>
        <li><strong className="text-foreground">Order warnings, never errors.</strong> A <code className={C}>migrate</code> before <code className={C}>install</code>, a <code className={C}>build</code> before <code className={C}>install</code>, or a <code className={C}>migrate</code> before <code className={C}>build</code> will probably fail — only enabled steps count — and the warning says which step to move. It is shown beside the list, not used to refuse the save.</li>
      </ul>
      <p className="text-muted text-sm leading-relaxed mb-4">
        <strong className="text-foreground">Old apps keep working.</strong> The older <code className={C}>install</code>,{" "}
        <code className={C}>build</code> and <code className={C}>migrate</code> settings are still read as the equivalent
        steps, so nothing has to be migrated by hand. One catch: an app whose saved settings still use those fields keeps
        winning over a <code className={C}>steps</code> list in <code className={C}>ez.json</code> — its commands are what
        deploys — and the app says so. Save the app&apos;s commands as steps to make the choice explicit; saving with
        steps removes the old fields.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-10">
        When you have not overridden the list, the form cannot show the file&apos;s steps: the API returns what the app
        overrides, not the resolved <code className={C}>ez.json</code> list. It shows a read-only{" "}
        <strong className="text-foreground">inherited from ez.json</strong> panel and an{" "}
        <strong className="text-foreground">Override steps</strong> button instead of guessing. Leave the override empty
        and the file decides.
      </p>

      <h3 id="steps-helper" className="text-base font-bold mt-8 mb-3 text-foreground">
        Steps through the operator helper (Windows Server){" "}
        <VersionBadge kind="added" version="1.4.16" />
      </h3>
      <p className="text-muted text-sm leading-relaxed mb-4">
        On Windows Server with the operator helper installed, each deploy step runs as your account in the release
        folder with a real hidden console that its children inherit, stdin from NUL, the operator&apos;s full
        environment and the app&apos;s Environment-tab values plus <code className={C}>PORT</code>,{" "}
        <code className={C}>EZ_APP</code>, <code className={C}>EZ_RELEASE</code> and{" "}
        <code className={C}>EZ_SHARED_DIR</code>. A step command may be a simple <code className={C}>npm</code> or{" "}
        <code className={C}>git</code> command, or a script file inside the release folder run directly:{" "}
        <code className={C}>powershell -NoProfile [-NonInteractive] -ExecutionPolicy Bypass -File &lt;relative .ps1&gt; [args]</code>{" "}
        or <code className={C}>cmd /c &lt;relative .bat or .cmd&gt;</code>. The script path must resolve inside the
        release folder (no <code className={C}>..</code>, no absolute path or other drive) and shell operators
        (<code className={C}>&amp;&amp; | ; &gt; &lt; $( backtick</code>) are refused. Existing npm scripts work
        unchanged, including scripts that call <code className={C}>powershell -NoProfile -ExecutionPolicy Bypass
        -File scripts\&lt;name&gt;.ps1</code> to run PowerShell, <code className={C}>pnpm</code>, <code className={C}>node</code>{" "}
        or <code className={C}>robocopy</code>. A refused step names the step and the exact command and suggests
        wrapping it in an npm script or putting it in a script file inside the release folder. A failed step shows
        the command, exit code and its last output lines readably; the full output stays in the deploy log, and a
        build step logs available memory when it starts. Since 1.4.17 a large step keeps a bounded tail (4 MiB per
        stream) of its output and the helper accepts the engine&apos;s 20-minute step timeout, so a noisy{" "}
        <code className={C}>next build --turbo</code> is not cut off. <code className={C}>@svgr/webpack</code>{" "}
        needs its own Turbopack rule — <code className={C}>experimental.turbo.rules</code> in Next 15,{" "}
        <code className={C}>turbopack.rules</code> in Next 16, with{" "}
        <code className={C}>{`'*.svg': { loaders: ['@svgr/webpack'], as: '*.js' }`}</code> — because Turbopack
        ignores the <code className={C}>webpack()</code> function; without it an <code className={C}>.svg</code>{" "}
        import fails at prerender with <code className={C}>Element type is invalid … got: object</code>.{" "}
        <VersionBadge kind="changed" version="1.4.17" />
      </p>

      <h3 id="failed-release-logs" className="text-base font-bold mt-8 mb-3 text-foreground">
        Log files kept from a failed release{" "}
        <VersionBadge kind="added" version="1.4.17" />
      </h3>
      <p className="text-muted text-sm leading-relaxed mb-4">
        A deployment that fails before the switch used to have its release folder deleted — including the
        project&apos;s own log files (for example <code className={C}>.kan-runtime/logs/build.log</code>), so the
        real build error could not be read afterwards. Since 1.4.17 every regular{" "}
        <code className={C}>*.log</code> file under the release (outside <code className={C}>node_modules</code>{" "}
        and <code className={C}>.git</code>) is copied into the app&apos;s deploy history before the folder is
        removed: the newest 256 KiB of each file, at most 1 MiB and 20 files per run, app secrets redacted, and
        only the last three failed runs are kept per app. The deployment shows links to each kept file in the
        dashboard (<code className={C}>GET /api/deployments/:id/runs/:runId/failed-log?path=…</code>) and the Hub{" "}
        (<code className={C}>hub:manageDeploy {`{ action: 'runFailedLog' }`}</code> with{" "}
        <code className={C}>deploy.logs</code>); the run record lists them as <code className={C}>failedLogs</code>.
      </p>

      <h2 id="requirements" className="text-xl font-bold mt-10 mb-4 text-foreground">Requirements</h2>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-4">
        <li><strong className="text-foreground">git</strong> on the server, on the PATH of the Easy DevOps service.</li>
        <li><strong className="text-foreground">PM2</strong> - install it with <code className={C}>npm install -g pm2</code>, accept the installer&apos;s offer, or press <strong className="text-foreground">Install PM2</strong> on this page; all three run the same command into your own npm prefix and default <code className={C}>PM2_HOME</code>.{" "}<VersionBadge kind="added" version="1.4.9" /> Creating an app when PM2 is missing still succeeds (creating does not start it) and the answer carries the offer. On a Windows Server in Server mode the service runs as <code className={C}>NT SERVICE\EasyDevOps</code> and cannot use your PM2 directly: without the opt-in operator helper, Hub deploys are refused with the reason (the fix names <code className={C}>ezz operator install</code>) while deploying from the local dashboard, as the user who runs PM2, works. With the helper installed and usable, Hub deploys run through it. See <a href="/docs/pm2-windows-server" className="text-primary hover:underline">PM2 on Windows Server</a>.</li>
      </ul>
      <p className="text-xs text-muted leading-relaxed mb-10">
        A deployment is started from the dashboard, from a GitHub Action through the deploy hook,
        from the Hub, or by CI calling the Hub. Since 1.4.10 the CLI also has{" "}
        <code className={C}>ezz deploy list|create|run|rollback|logs|status</code>; see the{" "}
        <a href="/docs/cli#automation" className="text-primary hover:underline">CLI Interface</a> page.{" "}<VersionBadge kind="added" version="1.4.10" />
      </p>

      <h2 id="first-app" className="text-xl font-bold mt-10 mb-4 text-foreground">Your first app{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <ol className="list-decimal pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>Open <strong className="text-foreground">Deployments</strong> in the dashboard and press <strong className="text-foreground">New app</strong>.</li>
        <li>Give it a name, the repository URL and the branch.</li>
        <li>Choose how the server reads the repository (below).</li>
        <li>Press <strong className="text-foreground">Deploy</strong> and watch the log.</li>
      </ol>
      <p className="text-muted text-sm leading-relaxed mb-4">A plain Node project needs nothing else: with no <code className={C}>ez.json</code>, Easy DevOps installs with the lockfile&apos;s package manager, runs the <code className={C}>build</code> script if there is one, and starts the <code className={C}>start</code> script.</p>

      <table className="w-full text-sm border-collapse mb-10">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Repository access</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">URL form</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">How it works</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Public</td>
            <td className="py-3 px-4 text-muted text-xs">https://…</td>
            <td className="py-3 px-4 text-muted text-xs">No credentials.</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Deploy key</td>
            <td className="py-3 px-4 text-muted text-xs">git@github.com:owner/repo.git</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">A new app generates an ed25519 SSH key as it is created. You add its public half to the repository under Settings → Deploy keys, read-only, or let the GitHub tab do it. The private half never leaves the server.</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Access token</td>
            <td className="py-3 px-4 text-muted text-xs">https://…</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">A personal access token stored on the server and sent only to the repository host. Read access to the one repository is enough.</td>
          </tr>
        </tbody>
      </table>

      <h2 id="deploy-keys" className="text-xl font-bold mt-10 mb-4 text-foreground">Deploy keys, in one step{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        With <strong className="text-foreground">Private — deploy key (SSH)</strong> selected, <strong className="text-foreground">Generate a deploy key for me</strong> is on by default. The app is created <em>without starting a deployment</em>, and the key is written in the same step: an ed25519 key in the app folder, with mode <code className={C}>600</code> (on Windows the data folder&apos;s ACL applies), so only the account Easy DevOps runs as can read it. The response shows the <strong className="text-foreground">public key</strong>, its SHA-256 <strong className="text-foreground">fingerprint</strong>, and an <strong className="text-foreground">Add deploy key</strong> link straight to the repository&apos;s GitHub settings. The private half is never in a response.
      </p>
      <ul className="list-disc pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li><strong className="text-foreground">Test connection</strong> runs <code className={C}>git ls-remote</code> with the app&apos;s key against the repository. For github.com it checks the server against GitHub&apos;s <strong className="text-foreground">published host keys</strong> (<code className={C}>StrictHostKeyChecking=yes</code>, never <code className={C}>accept-new</code>) and stops after 12 seconds. A wrong key, a changed host key, DNS, port 22 and a missing git each get their own reason and what to do next. Another SSH host is not tested; a deployment to one still uses <code className={C}>accept-new</code>.</li>
        <li><strong className="text-foreground">Add it to GitHub for me</strong> takes a GitHub token typed for that request. The token is used once and not stored. The key is added <strong className="text-foreground">read-only</strong>, and an older key with the same title is removed only after the new one is on the repository. A GitHub refusal is reported per step, so you can see whether the key or the old-key cleanup failed.</li>
        <li><strong className="text-foreground">Regenerate key</strong> replaces the private half at once, so the old key stops working on this server immediately. It is refused while a deployment is running, and the result names the previous fingerprint because GitHub still lists the old public key until someone removes it.</li>
        <li>An app created before this keeps its RSA key and keeps working until the key is regenerated. Nothing changes under it.</li>
      </ul>
      <p className="text-muted text-sm leading-relaxed mb-10">
        The private key is written only to <code className={C}>ez_deploys/&lt;app&gt;/id_deploy</code>; the pinned github.com keys are kept beside it in <code className={C}>known_hosts</code>. Neither the key nor a PEM block ever appears in a response, log, event or Hub payload. Live deployment lines redact the app&apos;s environment values and token before they leave the server.
      </p>

      <h2 id="ez-json" className="text-xl font-bold mt-10 mb-4 text-foreground">ez.json{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">Optional. Put it in the repository to keep the commands with the code. It is looked for at <code className={C}>ez.json</code>, then <code className={C}>deploy/ez.json</code>, then <code className={C}>.deploy/ez.json</code>.</p>
      <CodeBlock lang="json" filename="ez.json">{`{
  "runtime": "node",
  "steps": [
    { "run": "npm ci", "kind": "install" },
    { "run": "npm run build", "kind": "build" },
    { "run": "npx prisma migrate deploy", "kind": "migrate" }
  ],
  "start": "node dist/server.js",
  "port": 3000,
  "health": "/healthz",
  "execMode": "cluster",
  "instances": "max",
  "persist": ["data", "uploads/imgs"],
  "hooks": {
    "pre": "node scripts/check-env.js",
    "post": "node scripts/warm-cache.js"
  }
}`}</CodeBlock>
      <p className="text-muted text-sm leading-relaxed mb-4">
        An older file that still uses <code className={C}>install</code>, <code className={C}>build</code> and{" "}
        <code className={C}>migrate</code> as single fields deploys exactly as before; each one is read as a step.
      </p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Field</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Value</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Without it</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>runtime</code></td>
            <td className="py-3 px-4 text-muted text-xs"><code className={C}>&quot;node&quot;</code> — the only one accepted today</td>
            <td className="py-3 px-4 text-muted text-xs"><code className={C}>node</code></td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>steps</code></td>
            <td className="py-3 px-4 text-muted text-xs">Up to five ordered <code className={C}>{`{ run, kind, enabled? }`}</code> entries — see <a href="#steps" className="text-primary hover:underline">steps</a></td>
            <td className="py-3 px-4 text-muted text-xs">The old <code className={C}>install</code>/<code className={C}>build</code>/<code className={C}>migrate</code> fields, then <code className={C}>package.json</code></td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>install</code></td>
            <td className="py-3 px-4 text-muted text-xs">A command, a list of commands, or <code className={C}>false</code> to skip — still accepted, read as an <code className={C}>install</code> step</td>
            <td className="py-3 px-4 text-muted text-xs"><code className={C}>npm ci</code> with a lockfile (yarn and pnpm are detected), else <code className={C}>npm install</code></td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>build</code></td>
            <td className="py-3 px-4 text-muted text-xs">Same, read as a <code className={C}>build</code> step</td>
            <td className="py-3 px-4 text-muted text-xs">The <code className={C}>build</code> script, if the project has one</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>migrate</code></td>
            <td className="py-3 px-4 text-muted text-xs">Same, read as a <code className={C}>migrate</code> step after <code className={C}>build</code> and before <code className={C}>start</code></td>
            <td className="py-3 px-4 text-muted text-xs">No migration step</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>start</code></td>
            <td className="py-3 px-4 text-muted text-xs">One command — the long-running process</td>
            <td className="py-3 px-4 text-muted text-xs">The <code className={C}>start</code> script, else <code className={C}>node &lt;main&gt;</code></td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>port</code></td>
            <td className="py-3 px-4 text-muted text-xs">The port the app listens on</td>
            <td className="py-3 px-4 text-muted text-xs">No HTTP health check; the process only has to stay up</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>health</code></td>
            <td className="py-3 px-4 text-muted text-xs">A path, or <code className={C}>{`{ "path": "/healthz", "timeout": 60 }`}</code></td>
            <td className="py-3 px-4 text-muted text-xs"><code className={C}>/</code>, 60 seconds</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>execMode</code></td>
            <td className="py-3 px-4 text-muted text-xs"><code className={C}>&quot;fork&quot;</code> (one process) or <code className={C}>&quot;cluster&quot;</code> (one worker per instance)</td>
            <td className="py-3 px-4 text-muted text-xs"><code className={C}>fork</code> — exactly as before</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>instances</code></td>
            <td className="py-3 px-4 text-muted text-xs">A whole number from 1 to the CPU count, or <code className={C}>&quot;max&quot;</code> for one per CPU</td>
            <td className="py-3 px-4 text-muted text-xs">1</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>persist</code></td>
            <td className="py-3 px-4 text-muted text-xs">Folders or single files, or a list of them, kept across deployments and rollbacks — see <a href="#persistent-data" className="text-primary hover:underline">persistent data</a></td>
            <td className="py-3 px-4 text-muted text-xs">Nothing is kept; each deployment starts from the repository</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4"><code className={C}>hooks.pre</code> / <code className={C}>hooks.post</code></td>
            <td className="py-3 px-4 text-muted text-xs">Commands run before install, and after the release is live</td>
            <td className="py-3 px-4 text-muted text-xs">Nothing</td>
          </tr>
        </tbody>
      </table>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li>The port is passed to your app as <code className={C}>PORT</code>, so the port in <code className={C}>ez.json</code> is the port it actually listens on.</li>
        <li>With an explicit health path, only a 2xx or 3xx answer counts. With the default <code className={C}>/</code>, any answer that is not a server error does.</li>
        <li><strong className="text-foreground">migrate</strong> runs after the build, in the new release, with the same environment as the build. A failing command aborts the deployment before the switch, so the running release keeps running.</li>
        <li>Migrations are <strong className="text-foreground">forward-only</strong>: rolling the code back cannot undo a migration that already ran. Keep each migration backward-compatible for one release.</li>
        <li>A failing <strong className="text-foreground">post</strong> hook is reported as a warning; the release stays live.</li>
        <li>A mistake in <code className={C}>ez.json</code> stops the deployment before anything running is touched.</li>
      </ul>

      <h3 id="cluster-mode" className="text-base font-bold mt-8 mb-3 text-foreground">Cluster mode{" "}<VersionBadge kind="added" version="1.4.0" /></h3>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Cluster mode runs one worker per instance under PM2 and can reload a deployment without downtime: the new workers start before the old ones stop. It is off by default — <code className={C}>execMode</code> is <code className={C}>&quot;fork&quot;</code> with one instance, which is exactly how every app ran before these fields existed.
      </p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li><code className={C}>instances</code> must be a whole number from 1 to the number of CPUs on the server, or <code className={C}>&quot;max&quot;</code>. The error names the CPU count when the value is out of range or not a whole number.</li>
        <li>Cluster mode only accepts a Node app started by running a JS file directly: <code className={C}>node dist/index.js</code> or <code className={C}>node server.mjs</code>. <code className={C}>npm start</code>, yarn/pnpm scripts and non-Node commands are refused, because PM2 has to own the workers; the error tells you to change the start command to <code className={C}>node &lt;file&gt;</code>.</li>
        <li><code className={C}>instances</code> above 1 with <code className={C}>execMode: &quot;fork&quot;</code> is refused: several forked copies would all try to bind the same port. Choose <code className={C}>cluster</code> instead.</li>
        <li>A deployment of a cluster app that is already running in cluster mode uses <code className={C}>pm2 reload</code>; the first deployment, or a switch between fork and cluster, still stops and starts. Rollback follows the same rule, using the mode recorded in the release.</li>
        <li>The health check watches every worker. One errored, stopped or restarting worker is a boot crash and triggers the normal automatic rollback, even if another worker answers.</li>
        <li>The app shows how many workers are actually up, for example <code className={C}>Cluster · 3/4 online</code>. That count comes from PM2, so a cluster that only partly started is visible rather than assumed healthy; with PM2 not running it reads <code className={C}>0</code>.</li>
      </ul>
      <div className="bg-yellow-500/8 border border-yellow-500/20 rounded-lg p-4 text-sm text-muted mb-6">
        ⚠️ Cluster mode runs several copies of the app; it must be stateless (no in-memory sessions, sockets, caches or schedulers that assume one process). The dashboard shows this warning wherever the setting appears, but it never blocks a deployment.
      </div>

      <h3 id="any-language" className="text-base font-bold mt-8 mb-3 text-foreground">Any language{" "}<VersionBadge kind="added" version="1.4.0" /></h3>
      <p className="text-muted text-sm leading-relaxed mb-4">When <code className={C}>ez.json</code> gives the commands, they are run exactly as written — the project does not have to be Node. PM2 keeps any program running.</p>
      <CodeBlock lang="json" filename="ez.json — a Python app">{`{
  "install": "pip install -r requirements.txt",
  "build": false,
  "start": "python app.py",
  "port": 8000,
  "health": "/health"
}`}</CodeBlock>

      <h3 id="ez-json-steps" className="text-base font-bold mt-8 mb-3 text-foreground">Adding one to your project{" "}<VersionBadge kind="added" version="1.4.0" /></h3>
      <ol className="list-decimal pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>Open the app in the dashboard and go to its <strong className="text-foreground">ez.json</strong> tab. It shows a file written out from what the app deploys with today — copy it, or download it.</li>
        <li>Save it as <code className={C}>ez.json</code> at the top of the repository, next to <code className={C}>package.json</code>, and change the commands to match your project.</li>
        <li>Commit and push. The next deployment reads it; its log shows where each value came from — <code className={C}>[ez.json]</code>, <code className={C}>[package.json]</code> or <code className={C}>[override]</code>.</li>
      </ol>
      <p className="text-muted text-sm leading-relaxed mb-10">A value set on the app in the dashboard overrides the file. To let the file decide, leave that field empty on the app.</p>

      <h2 id="domain" className="text-xl font-bold mt-10 mb-4 text-foreground">A domain for the app{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">In the app&apos;s <strong className="text-foreground">Domain &amp; folder</strong> tab, type a domain name and optionally its <strong className="text-foreground">www</strong> form. A new name is created; an existing domain is re-pointed at the app. nginx proxies it to the app&apos;s port, and a deployment that changes the port takes the domain with it. The validation and nginx output are the same as the Domains page.</p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li>The app needs a port — set on it, or in <code className={C}>ez.json</code> with one deployment done — otherwise the link is refused with what to do.</li>
        <li><strong className="text-foreground">New certificate</strong> — issued over HTTP-01 at the same time (also covering <code className={C}>www</code> when chosen). If it cannot be issued (the DNS does not point here yet) the domain still works over HTTP; the result says why and you can issue it later from the SSL page.</li>
        <li><strong className="text-foreground">The link shows its stages live</strong> — <code className={C}>domain</code>, the certificate stages, <code className={C}>https</code>, nginx test and reload, then HTTPS verification — in the same dialog, through <code className={C}>ssl:progress</code>. A failed link is reported once, with its cause and what to do next.</li>
        <li><strong className="text-foreground">Existing certificate</strong> — choose one from the server&apos;s suggestion, wildcards included. Only the paths in that suggestion are used; a path typed by the caller is ignored.</li>
        <li><strong className="text-foreground">No certificate</strong> — the link is HTTP only.</li>
        <li><strong className="text-foreground">Redirect HTTP → HTTPS</strong> is on by default whenever a certificate is used, and the <strong className="text-foreground">Behind Cloudflare</strong> option works exactly as it does on the Domains page.</li>
        <li><strong className="text-foreground">A new wildcard certificate is refused.</strong> Wildcards need DNS-01, which linking does not do. Issue it from the SSL page, then link the app with that existing certificate.</li>
        <li>The result is an ordinary domain: it appears on the Domains page and is edited there. Deleting an app asks what to do with its domain; the default is to keep it.</li>
      </ul>

      <h2 id="folder" className="text-xl font-bold mt-10 mb-4 text-foreground">Where apps live, and moving one{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">New apps are created in the <strong className="text-foreground">deployments folder</strong>: <code className={C}>ez_deploys</code> inside the Easy DevOps data directory by default, changeable in Settings. <strong className="text-foreground">Changing the setting never moves an existing app</strong> — each app records the folder it was created in and keeps using it.</p>
      <p className="text-muted text-sm leading-relaxed mb-10">To move one, use <strong className="text-foreground">Move app</strong> in its Domain &amp; folder tab and give a folder. The app is stopped in PM2, its folder is moved to <code className={C}>&lt;folder&gt;/&lt;app name&gt;</code>, and it is started again from there. Moving to another disk copies every release and can take a while.</p>

      <h2 id="environment" className="text-xl font-bold mt-10 mb-4 text-foreground">Environment variables{" "}<VersionBadge kind="changed" version="1.4.16" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">Set them on the app, one <code className={C}>NAME=value</code> per line — a pasted <code className={C}>.env</code> file works. They are stored on the server only, and are available to install, build, migrate, custom and pre/post hook steps and the running app on Linux, Windows Personal and Windows Server (through the operator helper too). They are never written to the repository and never sent to the Hub; logs redact their values.</p>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Easy DevOps only sets these as process environment variables by default — it does not create a{" "}
        <code className={C}>.env</code> file. For a project that checks for one (for example a script that asserts{" "}
        <code className={C}>.env</code> exists), add <code className={C}>&quot;envFile&quot;: true</code> to{" "}
        <code className={C}>ez.json</code> (or the app&apos;s overrides). It is off by default. When on, every
        deployment writes <code className={C}>.env</code> into the new release folder from the app&apos;s
        Environment tab before the pre hook and steps run: sorted <code className={C}>NAME=value</code> lines with
        dotenv-compatible quoting. The file is restricted to the app&apos;s account (mode <code className={C}>0600</code>{" "}
        on Linux; on Windows an ACL granting only the app account, SYSTEM and Administrators), its contents are
        never logged, and a failure to write or restrict it stops the deployment at the settings step.
      </p>
      <CodeBlock lang="json" filename="ez.json">{`{
  "envFile": true
}`}</CodeBlock>
      <div className="mb-10" />

      <h2 id="persistent-data" className="text-xl font-bold mt-10 mb-4 text-foreground">Persistent data{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">
        Every deployment starts from a fresh checkout in a new release folder. That is what makes a failed build harmless and a rollback instant — but it also means the folder is disposable. A SQLite database, uploaded images, or a JSON log the app writes each day belong to that one release: the next deployment starts without them, and a rollback brings back the older release&apos;s <em>code</em>, not the data written since.
      </p>
      <p className="text-muted text-sm leading-relaxed mb-4">
        List the folders — or single files — your app writes to under <strong className="text-foreground">Folders and files to keep</strong> in the app&apos;s Edit form. Add one path at a time and it appears as a chip with an × to remove it. Each path is kept once outside the releases, and every release — new, older, rolled back — reaches it at the same path inside the project. Deploying, rolling back and pruning releases leave it alone.
      </p>
      <CodeBlock lang="json" filename="ez.json">{`{
  "persist": ["data", "uploads/imgs", "logs"]
}`}</CodeBlock>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li>Paths are relative to the project folder. A list set on the app in the dashboard or in the Hub overrides the file, like every other field.</li>
        <li><strong className="text-foreground">Prefer the folder.</strong> SQLite creates <code className={C}>-wal</code> and <code className={C}>-shm</code> files next to its database, so list <code className={C}>prisma</code>, not <code className={C}>prisma/hub.db</code> — keeping only the database can leave its latest writes behind. A single file works when the file is genuinely all there is, and on Windows it is kept as a hard link instead of a symlink.</li>
        <li>Up to 20 paths. <code className={C}>.git</code> and <code className={C}>node_modules</code> cannot be listed; dependencies are always installed fresh for each release.</li>
        <li>Paths may not overlap: listing <code className={C}>data</code> and <code className={C}>data/uploads</code> keeps only <code className={C}>data</code>.</li>
        <li>The running app receives the shared location as <code className={C}>EZ_SHARED_DIR</code>, for the rare case where it needs an absolute path.</li>
      </ul>

      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">When this happens</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">To the kept paths</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Deploy</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">Unchanged. The new release sees the same files the old one did.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Roll back</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">Unchanged. The older release sees the <em>current</em> data, not the copy it had when it was live.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Old releases pruned</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">Untouched. Release folders are deleted; the kept paths are not part of them.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Move app</td><td className="py-3 px-4 text-muted text-xs leading-relaxed">They move with the app and keep working.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Delete app</td><td className="py-3 px-4 text-muted text-xs leading-relaxed"><strong className="text-foreground">Kept by default</strong>, at the path shown when you delete. Tick &quot;Also delete the persistent data&quot; to remove them too.</td></tr>
        </tbody>
      </table>

      <h3 id="persistent-seed" className="text-base font-bold mt-8 mb-3 text-foreground">The first deployment, and after{" "}<VersionBadge kind="added" version="1.4.0" /></h3>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li>The first deployment after a path is listed seeds the kept location: from the live release when the app has already run, otherwise from the repository. After that the <strong className="text-foreground">kept copy is what counts</strong> — editing those files in the repository changes nothing, because the deployment will not overwrite data your app may have written since.</li>
        <li>A path that exists nowhere — a database written for the first time at runtime — is created empty: an empty folder, or an empty file when the name has an extension.</li>
        <li>Paths are linked in before install and build, so a build step can use them too. If a build deletes or replaces one, the deployment fails there, rather than finishing without the data.</li>
      </ul>

      <div className="bg-yellow-500/8 border border-yellow-500/20 rounded-lg p-4 text-sm text-muted mb-6">
        ⚠️ A rollback runs the older code against the <strong className="text-foreground">same data</strong>. A database migration in a newer release can leave the previous release unable to read it — and the migration itself cannot be undone by rolling the code back. Keep migrations backward compatible for one release, and run them from <code className={C}>migrate</code> rather than the post hook so a failed migration stops the deployment before the switch.
      </div>

      <p className="text-muted text-sm leading-relaxed mb-10">
        What not to keep: caches, compiled assets, anything the build recreates. And since each release installs its own dependencies, keeping <code className={C}>node_modules</code> would only hide which release is running with which packages — the disk cost of releases is expected, and releases are pruned for that reason.
      </p>

      <h2 id="github-actions" className="text-xl font-bold mt-10 mb-4 text-foreground">Deploying from GitHub Actions{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">Every push can deploy the pushed commit, and the commit&apos;s check on GitHub turns red if the deployment fails. This uses the <strong className="text-foreground">deploy hook</strong>: a small listener that is off until you switch it on.</p>
      <ol className="list-decimal pl-5 space-y-2 text-sm text-muted leading-relaxed mb-6">
        <li>On the Deployments page, open <strong className="text-foreground">Deploy hook → Configure</strong>, switch it on, and choose how GitHub reaches it.</li>
        <li>Open the app&apos;s <strong className="text-foreground">GitHub</strong> tab and create its deploy token. It is shown once.</li>
        <li>Add the two repository secrets it lists: <code className={C}>EZ_DEPLOY_URL</code> and <code className={C}>EZ_DEPLOY_TOKEN</code>.</li>
        <li>Commit the workflow file it generates to <code className={C}>.github/workflows/</code>.</li>
      </ol>

      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">How GitHub reaches the hook</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">What it means</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Through one of your domains <span className="text-green-500 text-xs">recommended</span></td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">One path, <code className={C}>/.ez-deploy/</code>, is added to that domain&apos;s nginx config. With a certificate on the domain the token travels over HTTPS. Nothing else — and nothing of the dashboard — becomes reachable.</td>
          </tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Directly, on its own port</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">The listener binds to loopback by default (port 6445). Setting its bind to <code className={C}>0.0.0.0</code> exposes it on every interface, and then it is <strong className="text-foreground">plain HTTP</strong>: the token is sent unencrypted, and the port has to be opened in the firewall. For private networks. The UI says so when you choose it.</td>
          </tr>
          <tr className="hover:bg-primary/[0.03] transition-colors">
            <td className="py-3 px-4 text-foreground font-medium">Through the Hub</td>
            <td className="py-3 px-4 text-muted text-xs leading-relaxed">For a server paired with a Hub. The Action calls the Hub, which forwards the request down the connection the server already holds open — <strong className="text-foreground">no inbound port, no public domain</strong>. The server still verifies the token itself; the Hub stores nothing. Enable &quot;Deploy from CI through the Hub&quot; in Settings → Hub.</td>
          </tr>
        </tbody>
      </table>
      <p className="text-muted text-sm leading-relaxed mb-6">The workflow file is the same whichever way you choose. Only the value of the <code className={C}>EZ_DEPLOY_URL</code> secret differs.</p>

      <h3 id="automatic-setup" className="text-base font-bold mt-8 mb-3 text-foreground">Do it for me{" "}<VersionBadge kind="added" version="1.4.0" /></h3>
      <p className="text-muted text-sm leading-relaxed mb-4">For a github.com repository, the GitHub tab can do the steps itself: it stores both secrets (encrypted, the way GitHub requires), commits the workflow file to the app&apos;s branch, and adds the deploy key read-only.</p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted leading-relaxed mb-6">
        <li>It needs a GitHub token that may write the repository&apos;s <strong className="text-foreground">secrets</strong>, <strong className="text-foreground">contents</strong> and <strong className="text-foreground">workflows</strong> — and administer it, for a deploy key. A token typed for this is used once and not stored.</li>
        <li>A new deploy token is created and goes straight into the repository&apos;s secrets. It is never shown, and the previous one stops working.</li>
        <li>Each step is reported on its own. If the token may write secrets but not workflows, the secrets are in place and you are told which step is left.</li>
        <li>Committing the workflow is a push to the branch, so it starts the first deployment.</li>
      </ul>

      <div className="bg-yellow-500/8 border border-yellow-500/20 rounded-lg p-4 text-sm text-muted mb-10">
        🔒 A deploy token can start a deployment of <strong className="text-foreground">its own app, from that app&apos;s configured repository</strong>, and read that deployment&apos;s status. It cannot choose the repository, the commands or the environment. Only a hash of it is stored; ten wrong attempts lock a client out for 15 minutes.
      </div>

      <h2 id="from-the-hub" className="text-xl font-bold mt-10 mb-4 text-foreground">Deploying from the Hub{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">A paired server&apos;s apps appear in the <strong className="text-foreground">Deployments</strong> section of its Hub page. What the Hub may do is decided <strong className="text-foreground">on the server</strong>, in Settings → Hub, one switch per action. All are off until you turn them on, and the server checks every request itself.</p>
      <table className="w-full text-sm border-collapse mb-6">
        <thead>
          <tr>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Permission</th>
            <th className="text-left py-2.5 px-4 text-[11px] font-bold uppercase tracking-wider text-muted border-b border-border">Allows</th>
          </tr>
        </thead>
        <tbody>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Deploy</td><td className="py-3 px-4 text-muted text-xs">Start a deployment of an existing app from its configured repository.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Roll back</td><td className="py-3 px-4 text-muted text-xs">Switch an app back to an earlier release.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">View deployment logs</td><td className="py-3 px-4 text-muted text-xs">Read a deployment&apos;s output.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Create, edit and delete apps</td><td className="py-3 px-4 text-muted text-xs">Add an app from a repository, change its settings, issue its deploy token, generate or regenerate its deploy key, test it, add it to GitHub read-only, delete an old release, or remove the app.</td></tr>
          <tr className="hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Read and edit environment variables</td><td className="py-3 px-4 text-muted text-xs">Separate from managing an app on purpose. Values pass through the Hub while being edited and are not stored there.</td></tr>
          <tr className="bg-primary/[0.015] hover:bg-primary/[0.03] transition-colors"><td className="py-3 px-4 text-foreground font-medium">Deploy from CI through the Hub</td><td className="py-3 px-4 text-muted text-xs">Let a GitHub Action trigger a deployment by calling the Hub.</td></tr>
        </tbody>
      </table>
      <p className="text-muted text-sm leading-relaxed mb-10">The list of apps and their status is always visible on the Hub: a paired server is a monitored server. It contains the <em>names</em> of environment variables, never their values. A deploy key can be generated, regenerated, tested and added to GitHub from the Hub under <code className={C}>deploy.manage</code>; only its public half and fingerprint ever come back. Linking a domain needs <code className={C}>deploy.manage</code> and <code className={C}>domains.create</code>, and <code className={C}>ssl.issue</code> when a new certificate is requested.</p>
      <p className="text-muted text-sm leading-relaxed mb-10">On a Windows Server in Server mode, without the opt-in operator helper the Hub refuses a deployment before it starts: the agent runs as <code className={C}>NT SERVICE\EasyDevOps</code> and cannot use the operator&apos;s PM2 directly, so nothing is fetched, written or rolled back. The reason says which account&apos;s PM2 to use and the fix names <code className={C}>ezz operator install</code> (or <code className={C}>ezz service repair</code> so the server can record the account); deploy from the local dashboard on that server, as that user. With the operator helper installed and usable, Hub deploys work through it — its git, npm and pm2 commands go through the helper, and a deploy step command that is not a simple npm/node/git command fails with a clear error.{" "}<VersionBadge kind="added" version="1.4.11" /> See <a href="/docs/pm2-windows-server" className="text-primary hover:underline">PM2 on Windows Server</a>.</p>

      <h2 id="rollback" className="text-xl font-bold mt-10 mb-4 text-foreground">Rolling back{" "}<VersionBadge kind="added" version="1.4.0" /></h2>
      <p className="text-muted text-sm leading-relaxed mb-4">The app&apos;s <strong className="text-foreground">Releases</strong> tab lists what is on disk. Rolling back starts an earlier release exactly as it was built — nothing is fetched or rebuilt. The newest five releases are kept by default (2–20); the live one and the one before it are never deleted. The list follows a deployment started from outside the dashboard — a push through GitHub Actions or the Hub — on its own.</p>
      <p className="text-muted text-sm leading-relaxed mb-4">Each older release also has a <strong className="text-foreground">Delete</strong> button beside <strong className="text-foreground">Roll back</strong>. Deleting removes that release&apos;s folder from the server; its deployment log stays, and persistent data is not touched. The live release and the one an automatic rollback would return to cannot be deleted, and nothing can be deleted while a deployment of the app is running.</p>
      <p className="text-muted text-sm leading-relaxed mb-10">Automatic rollback can be switched off per app. Then an unhealthy release is stopped and the deployment is reported as failed.</p>

      <h2 id="files" className="text-xl font-bold mt-10 mb-4 text-foreground">Where things live</h2>
      <CodeBlock lang="text" filename="In the deployments folder">{`ez_deploys/<app>/releases/<id>/    ← one checkout per deployment, built in place
ez_deploys/<app>/shared/           ← the persistent paths (folders and files) listed under persistent data
ez_deploys/<app>/logs/<id>.log     ← that deployment's output
ez_deploys/<app>/failed-logs/<id>/ ← *.log files kept from a failed release (last 3)
ez_deploys/<app>/runs/<id>.json    ← that deployment's state
ez_deploys/<app>/id_deploy         ← the app's private deploy key (mode 600)
ez_deploys/<app>/known_hosts       ← GitHub's pinned host keys, written before a fetch`}</CodeBlock>

      <DocsPagination
        prev={{ title: "SSL Manager", href: "/docs/ssl", section: "Using the CLI" }}
        next={{ title: "Background Service", href: "/docs/service", section: "Operations" }}
      />
    </DocPage>
  );
}
