import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Legal documents live in `content/` as French Markdown, so the legal team can
 * edit them without touching code. They are read at build time (every legal
 * route is statically generated) and rendered by
 * `components/legal/legal-document.tsx`.
 *
 * The slug is the public URL segment under `/legal/`, and it matches the links
 * the documents themselves use (e.g. a doc linking `/legal/conditions-createurs`
 * resolves to the entry below).
 */
const CONTENT_DIR = path.join(process.cwd(), "content");

type LegalDocument = {
  /** Folder under `content/`. */
  dir: "legal" | "creators" | "help";
  file: string;
  /** `Legal.*` message keys used for the page title and description. */
  titleKey: string;
  descriptionKey: string;
};

export const LEGAL_DOCUMENTS = {
  "conditions-utilisation": {
    dir: "legal",
    file: "conditions.fr.md",
    titleKey: "conditionsTitle",
    descriptionKey: "conditionsDescription",
  },
  donnees: {
    dir: "legal",
    file: "donnees.fr.md",
    titleKey: "donneesTitle",
    descriptionKey: "donneesDescription",
  },
  "mentions-legales": {
    dir: "legal",
    file: "mentions-legales.fr.md",
    titleKey: "mentionsTitle",
    descriptionKey: "mentionsDescription",
  },
  confidentialite: {
    dir: "legal",
    file: "confidentialite.fr.md",
    titleKey: "privacyTitle",
    descriptionKey: "privacyDescription",
  },
  "charte-contenu": {
    dir: "legal",
    file: "charte-contenu.fr.md",
    titleKey: "charterTitle",
    descriptionKey: "charterDescription",
  },
  "conditions-createurs": {
    dir: "creators",
    file: "conditions-createurs.fr.md",
    titleKey: "creatorTermsTitle",
    descriptionKey: "creatorTermsDescription",
  },
  "droits-auteur": {
    dir: "creators",
    file: "droits-auteur.fr.md",
    titleKey: "authorRightsTitle",
    descriptionKey: "authorRightsDescription",
  },
  "suppression-compte": {
    dir: "help",
    file: "suppression-compte.fr.md",
    titleKey: "accountDeletionTitle",
    descriptionKey: "accountDeletionDescription",
  },
} as const satisfies Record<string, LegalDocument>;

export type LegalSlug = keyof typeof LEGAL_DOCUMENTS;

/** Load a legal document, without its leading "Version de travail" blockquote. */
export async function loadLegalDocument(slug: LegalSlug): Promise<string> {
  const doc = LEGAL_DOCUMENTS[slug];
  const raw = await readFile(path.join(CONTENT_DIR, doc.dir, doc.file), "utf8");
  return stripLeadingBlockquote(raw);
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

