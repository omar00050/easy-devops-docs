import type { Metadata } from "next";
import { ArrowUpCircle } from "lucide-react";
import DocPage from "@/components/DocPage";
import { renderMarkdown } from "@/lib/changelog";
import { getChangelog } from "@/lib/changelogSource";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Every Easy DevOps release, newest first, rendered from CHANGELOG.md — what changed in each version, upgrading notes and direct version anchors.",
  keywords: [
    "Easy DevOps changelog",
    "Easy DevOps release notes",
    "upgrading Easy DevOps",
    "version history",
    "what changed",
  ],
  alternates: { canonical: "/docs/changelog" },
  openGraph: {
    type: "article",
    url: "/docs/changelog",
    siteName: "Easy DevOps",
    title: "Changelog",
    description:
      "Every Easy DevOps release, newest first, rendered from CHANGELOG.md — what changed in each version, upgrading notes and direct version anchors.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Changelog",
    description:
      "Every Easy DevOps release, newest first, rendered from CHANGELOG.md — what changed in each version, upgrading notes and direct version anchors.",
  },
};

const UPGRADE_TITLE_RE = /^(upgrading|updating|if you updated)/i;

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "section"
  );
}

function uniqueSectionId(anchor: string, title: string, used: Set<string>): string {
  const base = `${anchor}-${slugify(title)}`;
  let id = base;
  let counter = 2;
  while (used.has(id)) {
    id = `${base}-${counter}`;
    counter++;
  }
  used.add(id);
  return id;
}

export default function ChangelogPage() {
  const { releases } = getChangelog();
  const exampleAnchor = releases[0] ? `#${releases[0].anchor}` : "#1-4-12";

  return (
    <DocPage
      section="Reference"
      title="Changelog"
      description={`Every Easy DevOps release, newest first, rendered from the repository's CHANGELOG.md. Each version has its own anchor (for example ${exampleAnchor}), and "Upgrading from …" notes are called out.`}
    >
      <p className="changelog-note">
        Releases come straight from the repository&apos;s CHANGELOG.md. Version badges across these
        docs link to these anchors, so each &ldquo;Added in&rdquo; or &ldquo;Changed in&rdquo; note
        resolves to the release that introduced it.
      </p>

      {releases.map((release) => {
        const usedIds = new Set<string>();

        return (
          <article key={release.anchor} className="changelog-release">
            <h2 id={release.anchor} className="changelog-version">
              <span>{release.version}</span>
              {release.date && <span className="changelog-version-date"> — {release.date}</span>}
            </h2>

            {release.intro && (
              <div
                className="changelog-md changelog-release-intro"
                dangerouslySetInnerHTML={{ __html: renderMarkdown(release.intro) }}
              />
            )}

            {release.sections.map((section) => {
              const id = uniqueSectionId(release.anchor, section.title, usedIds);
              const isUpgrade = UPGRADE_TITLE_RE.test(section.title.trim());

              if (isUpgrade) {
                return (
                  <section key={id} className="changelog-upgrade">
                    <div className="changelog-upgrade-label-row">
                      <ArrowUpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="changelog-upgrade-label">Upgrade notes</span>
                    </div>
                    <h3 id={id} className="changelog-upgrade-heading">
                      {section.title}
                    </h3>
                    <div
                      className="changelog-md"
                      dangerouslySetInnerHTML={{ __html: renderMarkdown(section.markdown) }}
                    />
                  </section>
                );
              }

              return (
                <section key={id} className="changelog-section">
                  <h3 id={id} className="changelog-section-heading">
                    {section.title}
                  </h3>
                  <div
                    className="changelog-md"
                    dangerouslySetInnerHTML={{ __html: renderMarkdown(section.markdown) }}
                  />
                </section>
              );
            })}
          </article>
        );
      })}
    </DocPage>
  );
}
