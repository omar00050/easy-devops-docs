import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import DocsPagination from "@/components/DocsPagination";
import VersionBadge from "@/components/VersionBadge";

export const metadata: Metadata = {
  title: "Security advisories",
  description: "Affected versions, security fixes and upgrade instructions for Easy DevOps security releases, including the 1.4.19 and 1.4.20 nginx and SSL folder permissions fix and the 1.4.7 recovery for servers broken by the 1.4.4–1.4.6 upgrades.",
  alternates: { canonical: "/docs/security-advisories" },
};

export default function SecurityAdvisoriesPage() {
  return (
    <DocPage section="Operations" title="Security advisories" description="Check which installations are affected and what to do on each server.">
      <h2 id="v1-4-19" className="text-xl font-bold mb-4">
        1.4.19 and 1.4.20: nginx and SSL folder permissions on Windows{" "}
        <VersionBadge kind="added" version="1.4.19" />{" "}
        <VersionBadge kind="changed" version="1.4.20" />
      </h2>
      <p className="text-sm leading-relaxed mb-4">
        <strong>Affected: Windows only, versions before 1.4.20. Linux is not affected.</strong>{" "}
        Windows Server mode is the most exposed: since 1.4.18 the service starts nginx at boot as{" "}
        <code>SYSTEM</code>. Easy DevOps creates <code>C:\nginx</code> and the SSL folder under the
        drive root, so they inherit <code>C:\</code>&apos;s permissions. On Windows Server,{" "}
        <code>Users</code> can create files and folders in them; on a Windows client,{" "}
        <code>Authenticated Users</code> get Modify. Any signed-in local account could replace{" "}
        <code>nginx.exe</code>, add a DLL or add an included <code>.conf</code>, which is local
        privilege escalation.
      </p>
      <p className="text-sm leading-relaxed mb-4">
        <strong>Fixed in 1.4.19 and 1.4.20.</strong> Inherited write access for <code>Users</code>{" "}
        and <code>Authenticated Users</code> is removed from the configured nginx and SSL folders.
        1.4.19 fixed this except for <code>C:\nginx</code> on Windows Server, where the folder could
        not be read and <code>ezz nginx secure-dir</code> reported{" "}
        <code>C:\nginx: NOT fixed — the folder has no readable permission entries</code> (the SSL
        folder was fixed). Ordinary users could still create files and folders in{" "}
        <code>C:\nginx</code>. 1.4.20 completes the fix: it reads the full permission output and
        checks the service account&apos;s Modify grant after a fix.
      </p>
      <p className="text-sm leading-relaxed mb-4">
        The current permissions are saved to <code>&lt;dataDir&gt;\acl-backups\</code> first and
        restored automatically if a check fails. SYSTEM, Administrators, your account, the service
        account and CREATOR OWNER are never touched. Explicit write grants and files owned by another
        account are reported for review and never changed.
      </p>
      <h3 id="upgrade-1-4-19" className="text-lg font-bold mt-8 mb-3">What to do</h3>
      <p className="text-sm leading-relaxed mb-4">
        On Windows Server, from an Administrator PowerShell: upgrade with{" "}
        <code>cd C:\</code>, <code>npm i -g easy-devops@1.4.20</code>, run{" "}
        <code>ezz service repair</code>, then check with <code>ezz service status</code>.{" "}
        <code>ezz service status</code> should show{" "}
        <code>nginx folder permissions: ok (secured C:\nginx, C:\ssl)</code>. On Windows Personal
        mode, run <code>ezz nginx secure-dir</code> to check and{" "}
        <code>ezz nginx secure-dir --confirm</code> from an Administrator PowerShell to fix. See{" "}
        <a href="/docs/windows-server#nginx-folder-permissions" className="text-primary hover:underline">
          nginx and SSL folder permissions
        </a>
        .
      </p>

      <h2 id="v1-4-7" className="text-xl font-bold mt-10 mb-4">1.4.7: the security fixes, with an upgrade that works</h2>
      <p className="text-sm leading-relaxed mb-4">
        <strong>1.4.4, 1.4.5 and 1.4.6 are not recommended.</strong> They contain real security fixes, and every one
        of them stays in 1.4.7. But they also broke upgrades. On Windows Server, the service-file protection could
        leave the files under <code>bin</code> and <code>runtime</code> with empty access-control lists, so an
        administrator could no longer read <code>EasyDevOps.exe</code> and the service would not start. On Linux the
        service could stop with a database error and never start again, and the rollback did not bring it back.
        1.4.7 repairs those failures without undoing one security change: a security fix that breaks install,
        update, repair or an administrator&apos;s access is a failed fix, so availability and security are both
        requirements now.
      </p>
      <p className="text-sm leading-relaxed mb-4">
        For an npm installation, update with <code>npm install -g easy-devops@1.4.7</code> (on Windows Server, from
        an Administrator PowerShell). A source installation updates the checkout that runs the service to the 1.4.7
        release. Confirm <code>ezz --version</code> reports 1.4.7.
      </p>
      <h3 id="recover-1-4-7" className="text-lg font-bold mt-8 mb-3">If you updated to 1.4.4, 1.4.5 or 1.4.6</h3>
      <ol className="list-decimal pl-5 space-y-2 text-sm leading-relaxed">
        <li>
          Install 1.4.7 as above, then recover the service. Windows Server, in an Administrator PowerShell:{" "}
          <code>ezz service recover</code> and <code>ezz service status</code>. <code>ezz service status</code> must
          show the same version on <code>Service version</code> and <code>CLI version</code>, and{" "}
          <code>C:\ProgramData\easy-devops\logs\EasyDevOps.out.log</code> must start with{" "}
          <code>Easy DevOps daemon v1.4.7</code>.
        </li>
        <li>
          Linux: <code>ezz service recover</code>, which asks for sudo unless you are root, then{" "}
          <code>ezz service status</code>. <code>systemctl status easy-devops</code> must report active, and{" "}
          <code>journalctl -u easy-devops -n 50</code> must not repeat <code>Failed to initialize database</code>.
        </li>
        <li>
          If <code>ezz</code> itself cannot run, use the manual recovery — the Windows <code>icacls</code> reset and
          the SYSTEM fallback, or the Linux read-only database check with the safe fix for each result. It is in{" "}
          <a href="/docs/troubleshooting#service-stopped-after-update-1-4-4" className="text-primary hover:underline">
            Troubleshooting: the service stopped after updating to 1.4.4–1.4.6
          </a>
          , and in the 1.4.7 changelog.
        </li>
      </ol>
      <p className="text-sm leading-relaxed mt-4">
        Nothing else is needed: do not reinstall, do not delete the database, and do not re-run the update to
        &quot;make sure&quot;. If the CLI was updated with npm but the service still reports the older version, that
        is version drift — run <code>ezz service repair</code> as administrator and see{" "}
        <a href="/docs/troubleshooting#version-drift" className="text-primary hover:underline">
          the service runs an older version than the CLI
        </a>
        . A daemon that crashes with <code>EPERM</code> while renaming <code>jobs.owner</code> is fixed in 1.4.7 as
        well.
      </p>

      <h2 id="v1-4-5" className="text-xl font-bold mt-10 mb-4">The 1.4.5 and 1.4.6 security update</h2>
      <p className="text-sm leading-relaxed mb-4">
        <strong>1.4.4 and earlier are affected by the remaining issues fixed in 1.4.5.</strong>{" "}
        The security audit covered 1.4.3. Version 1.4.4 fixed the deployment, Windows permission,
        private-key and runtime findings in its advisory. Version 1.4.5 completes the audit and also
        fixes Windows Server repair and status failures when the existing wrapper cannot be opened.
        Version 1.4.6 finished the uninstall work described below. All of these fixes are in 1.4.7, which
        replaces their upgrade instructions with the recovery steps above.
      </p>
      <h3 id="requirements" className="text-lg font-bold mt-8 mb-3">What the security update requires</h3>
      <p className="text-sm leading-relaxed mb-4">
        Use the dashboard directly on the server or through a local HTTPS reverse proxy or secure tunnel. The
        dashboard no longer listens on a network interface; remote access goes through a local HTTPS proxy or an SSH
        tunnel. Pair remote Hubs over <code>https</code>. Hub permissions are stricter: certificate paths and raw
        Advanced nginx content need <code>nginx.config.view</code>, deployment diagnostics need{" "}
        <code>deploy.logs</code>, and raw Advanced nginx edits need <code>nginx.config.edit</code>.
      </p>
      <p className="text-sm leading-relaxed mb-4">For a custom Windows nginx or SSL directory, an administrator must also set the matching machine environment variable, <code>EASY_DEVOPS_APPROVED_NGINX_DIR</code> or <code>EASY_DEVOPS_APPROVED_SSL_DIR</code>, to its existing absolute directory before a repair.</p>
      <p className="text-sm leading-relaxed mb-4">On Linux, custom certificate or nginx configuration paths must be inside the supported Easy DevOps roots. If this server used paths outside those roots, move the files and update the dashboard settings before the next certificate operation or update. The <code>nginx -t</code> check and managed-certificate inventory report any path that is still unsupported.</p>
      <h3 id="fixes" className="text-lg font-bold mt-8 mb-3">What changed</h3>
      <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed">
        <li>Deployment-generated PM2 configuration, launchers and release metadata now live in an engine-owned directory outside the app checkout. They use exclusive temporary files and atomic replacement, so links in a repository cannot redirect those writes.</li>
        <li>Windows ACL grant and revoke operations call the permissions tool with a direct argument list. Only approved, canonical, existing directories are accepted, and links, reparse points, system trees, and container roots are refused. Recursive ACL repair also refuses hard-linked files before a protected tree is reset.</li>
        <li>Windows Server data migration refuses linked, reparse-pointed, and non-directory source or destination paths, and hard-linked destination files, before copying. A hard-linked source file is only read. The Server mode marker uses exclusive creation and atomic replacement. Windows reinstall removes the registered service through the service manager before replacing the wrapper, waits for the service record to disappear, and stops on an unknown service state.</li>
        <li>Windows Server uninstall now displays each operation and fails a stage that runs longer than five minutes. Removal uses one preflighted recursive permission operation instead of one process per object. Keeping data performs no copy or move. Moving data copies and verifies user files only, excludes runtime and wrapper folders, and keeps a backup. A copy, verification, activation, or deadline failure restores the live source before the database is reopened. If Windows blocks a rollback, the error names both paths so the data remains recoverable.</li>
        <li>Windows nginx commands treat paths from settings as literal PowerShell values, so path characters cannot be evaluated as another command.</li>
        <li>Linux nginx error-log views use a bounded reader with direct arguments, and backend URLs with embedded usernames or passwords are refused before configuration is written.</li>
        <li>Raw Advanced nginx content requires <code>nginx.config.edit</code>. Typed values that become nginx configuration reject line breaks, <code>;</code>, <code>{"{"}</code>, and <code>{"}"}</code> before a file is written.</li>
        <li>Changing an app's repository origin clears its stored token, so a token for the previous repository cannot be sent to the new one.</li>
        <li>Site and ACME account private keys use private directories and <code>0600</code> files. Renewal replaces keys atomically, and renewal and service repair correct existing permissions.</li>
        <li>Authenticated Git fetches keep tokens and their encoded forms in child-only environment configuration, away from process arguments and deployment logs.</li>
        <li>The daemon resolves modules only inside its pinned runtime. Optional WebSocket accelerators use admin-owned throwing stubs, and service environments disable those accelerators explicitly. Install and repair replace the Windows runtime and wrapper folders instead of merging into old content, and every optional-package stub is recreated even when a previous package or link has the same name. Update and runtime update reapply the protections.</li>
        <li>Linux systemd installation stages the unit in a fresh private directory with an exclusively created file and cleans it up after success or failure.</li>
        <li>The updater validates the complete version before stopping anything and passes that validated value as a separate argument.</li>
        <li>Deployment output is redacted before it is stored or sent. Log reads and retirement refuse links and changed parent directories. Logs and diagnostic fields written by versions before 1.4.5 are retired before Hub progress or purge backups can read them.</li>
        <li>The Windows Node installer uses a private per-attempt directory and verifies the expected SHA-256 before launch. Linux installer helpers are bundled and hash-pinned. Automatic nvm-windows installation remains disabled unless a reviewed executable digest is configured, and a missing nvm installation fails closed.</li>
        <li>Linux permission setup accepts only the dedicated Easy DevOps SSL and nginx configuration roots after checking links, ownership and writable ancestors.</li>
        <li>Certificate issuance, deletion and purge share one lifecycle lock, which recovers safely when an owner process ID has been reused. Removal deletes only files recorded in the managed-artifact manifest, without recursive directory removal. Unrelated files, linked paths and unsafe roots are preserved.</li>
        <li>Deleting a domain can retain a shared, unmanaged, or otherwise unsafe certificate while still deleting the domain. Reference checks follow renamed hard links and linked nginx configuration directories with cycle protection. The result explains why the certificate was retained and lists remaining configuration references by filename and line. If purge cannot finish certificate cleanup, it preserves the data directory and managed-artifact manifest.</li>
        <li>An SSL directory that overlaps the data directory, including through a linked canonical path, is refused.</li>
        <li>The dashboard, including passwordless mode, is reachable only on loopback. Remote sessions require a local HTTPS proxy or tunnel and use secure cookies. New remote Hub links require HTTPS.</li>
        <li>Nginx log tails and deployment output use fixed byte and line limits, so large files and noisy builds cannot exhaust the daemon.</li>
        <li>Failed setup-code guesses are counted atomically under concurrent requests. A stale empty or incomplete lock left by an interrupted process is recovered instead of blocking setup.</li>
        <li>Hub pairing responses are read through a streaming 16 KiB limit and fail safely on invalid framing or stalled bodies.</li>
        <li>Routine Hub telemetry uses explicit safe projections. Certificate paths and raw nginx settings require <code>nginx.config.view</code>, and deployment diagnostics require <code>deploy.logs</code>. A credential-bearing backend host saved by an older version is omitted before transmission.</li>
        <li>Revoking Hub configuration access clears retained SSL path data. Revoking deployment-log access immediately removes diagnostics from the last deployment payload before process state is refreshed. Telemetry and commands already loading recheck the current grants before results or side-channel events are sent. Slow mutations recheck immediately before changing PM2, domains, certificates, deployments, hooks, or nginx, and queued progress is discarded when the permission revision changes. Permission refreshes run serially, so an older response cannot overwrite a newer revocation, and malformed permission maps are refused.</li>
        <li>Windows service and access-control operations pass values as separate executable arguments. Elevated commands rebuild their environment from Windows and machine values, so inherited paths and Node loader settings cannot choose the tools, service locations, or modules used after elevation. Approved dedicated Easy DevOps directories beneath <code>ProgramData</code> remain supported, while system trees and container roots are refused. The data root is normalized to Administrators ownership before service and installing-account access is applied.</li>
        <li>Dashboard updates reserve one run before checking the registry and use an atomic per-run worker claim. Persisted status, version, process ID and port fields are bounded and validated, a status file that grows after it is opened is rejected, and concurrent requests cannot launch overlapping updates.</li>
        <li>Windows Server repair stops the service before checking its wrapper, reports an unreadable wrapper without replacing it, restores the service, and no longer ends with <code>EPERM</code>. Access-denied service files appear as unknown rather than as an absent installation. Service status reports each probe failure as a warning, and deletion waits until Windows has released the service registration.</li>
        <li>1.4.7 adds no new restriction to the list above. It repairs delivery: Windows code-tree protection keeps every file readable by SYSTEM and Administrators and verifies it after writing, the Linux unit is generated from a template with <code>Environment=</code> in <code>[Service]</code>, the newly installed version runs its own setup before its service starts, and a rollback restores the package, the unit or XML and the runtime together, verified by the daemon heartbeat.</li>
      </ul>
      <DocsPagination
        prev={{ title: "Maintenance & Updates", href: "/docs/maintenance", section: "Operations" }}
        next={{ title: "Troubleshooting", href: "/docs/troubleshooting", section: "Operations" }}
      />
    </DocPage>
  );
}
