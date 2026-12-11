import { LEGAL_MARKDOWN } from "@/content/legal.generated";

/**
 * Legal documents live in `content/` as French Markdown, so the legal team can
 * edit them without touching code.
 *
 * They are NOT read from disk at build time: `scripts/build-legal-content.mjs`
 * bundles them into `src/content/legal.generated.ts` before `next build`, so
 * prerendering never depends on the process working directory (on Vercel the
 * cwd during prerender is not the repository root, which made `node:fs` fail
 * with ENOENT).
 *
 * The slug is the public URL segment under `/legal/`, and it matches the links
 * the documents themselves use (e.g. a doc linking `/legal/conditions-createurs`
 * resolves to the entry below).
 */
type LegalDocument = {
  /** Folder + file under `content/` (without the `.fr.md` extension). */
  source: string;
  /** `Legal.*` message keys used for the page title and description. */
  titleKey: string;
  descriptionKey: string;
};

export const LEGAL_DOCUMENTS = {
  "conditions-utilisation": {
    source: "legal/conditions",
    titleKey: "conditionsTitle",
    descriptionKey: "conditionsDescription",
  },
  "mentions-legales": {
    source: "legal/mentions-legales",
    titleKey: "mentionsTitle",
    descriptionKey: "mentionsDescription",
  },
  confidentialite: {
    source: "legal/confidentialite",
    titleKey: "privacyTitle",
    descriptionKey: "privacyDescription",
  },
  "charte-contenu": {
    source: "legal/charte-contenu",
    titleKey: "charterTitle",
    descriptionKey: "charterDescription",
  },
  "conditions-createurs": {
    source: "creators/conditions-createurs",
    titleKey: "creatorTermsTitle",
    descriptionKey: "creatorTermsDescription",
  },
  "droits-auteur": {
    source: "creators/droits-auteur",
    titleKey: "authorRightsTitle",
    descriptionKey: "authorRightsDescription",
  },
  "suppression-compte": {
    source: "help/suppression-compte",
    titleKey: "accountDeletionTitle",
    descriptionKey: "accountDeletionDescription",
  },
} as const satisfies Record<string, LegalDocument>;

export type LegalSlug = keyof typeof LEGAL_DOCUMENTS;

/** Load a legal document, without its leading "Version de travail" blockquote. */
export function loadLegalDocument(slug: LegalSlug): string {
  const { source } = LEGAL_DOCUMENTS[slug];
  const markdown = LEGAL_MARKDOWN[source];

  if (!markdown) {
    throw new Error(
      `Missing legal document "${source}" for /legal/${slug}: ` +
        `add content/${source}.fr.md and run "npm run content:build".`,
    );
  }

  return stripLeadingBlockquote(markdown);
}


/**
 * Removes the FIRST blockquote of the document (the internal "Version de
 * travail" note). Every other blockquote is kept.
 */
export function stripLeadingBlockquote(markdown: string): string {
  const lines = markdown.split("\n");
  const start = lines.findIndex((line) => line.trimStart().startsWith(">"));
  if (start === -1) {
    return markdown;
  }

  // The blockquote ends at the first line that is neither quoted nor blank.
  let end = start;
  while (end < lines.length) {
    const line = lines[end];
    const isQuoted = line.trimStart().startsWith(">");
    const isBlank = line.trim() === "";
    if (!isQuoted && (!isBlank || end > start)) {
      break;
    }
    end += 1;
  }

  // Keep everything before the blockquote and everything after it.
  const rest = [...lines.slice(0, start), ...lines.slice(end)];
  while (rest.length > 0 && rest[0].trim() === "") {
    rest.shift();
  }
  return rest.join("\n");
}

/**
 * True while the document still contains a square-bracket placeholder
 * ("[À DÉCIDER", "[À VÉRIFIER", "[adresse"…). The legal pages stay `noindex`
 * until the legal team has filled them in — nothing here decides *what* the
 * placeholder should say.
 */
export function hasPlaceholders(markdown: string): boolean {
  const unescaped = markdown
    .replace(/&#91;/g, "[")
    .replace(/\\\[/g, "[")
    .replace(/\\\]/g, "]");

  return /\[[^\]\n]+\]/.test(unescaped);
}

