import Link from "next/link";
import { versionAnchor } from "@/lib/changelog";

const LABELS = {
  added: "Added",
  changed: "Changed",
  removed: "Removed",
} as const;

export type VersionBadgeKind = keyof typeof LABELS;

export interface VersionBadgeProps {
  kind: VersionBadgeKind;
  version: string;
  className?: string;
}

export function VersionBadge({ kind, version, className }: VersionBadgeProps) {
  const label = LABELS[kind];
  const classes = "version-badge version-badge--" + kind + (className ? " " + className : "");

  return (
    <Link
      href={"/docs/changelog#" + versionAnchor(version)}
      className={classes}
      title={`${label} in ${version} — see the changelog`}
    >
      {label} in {version}
    </Link>
  );
}

export default VersionBadge;
