import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Legal documents live in `content/legal/` as French Markdown, so the legal
 * team can edit them without touching code. They are read at build time
 * (the legal routes are statically generated) and rendered by
 * `components/legal/legal-document.tsx`.
 */
const LEGAL_DIR = path.join(process.cwd(), "content", "legal");

export type LegalSlug = "conditions" | "donnees";

/** Load a legal document, without its leading "Version de travail" blockquote. */
export async function loadLegalDocument(slug: LegalSlug): Promise<string> {
  const raw = await readFile(path.join(LEGAL_DIR, `${slug}.fr.md`), "utf8");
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
