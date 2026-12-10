/**
 * Slug used for heading anchors, e.g. "7. Ton solde Chronicles" →
 * "7-ton-solde-chronicles", so an article can be linked as
 * /legal/conditions#7-ton-solde-chronicles.
 */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Maps every heading of a Markdown document to a unique anchor id.
 * Duplicate headings get a "-2", "-3"… suffix so ids stay unique.
 */
export function buildHeadingIds(markdown: string): Map<string, string> {
  const counts = new Map<string, number>();
  const ids = new Map<string, string>();

  for (const line of markdown.split("\n")) {
    const match = /^#{1,6}\s+(.+?)\s*$/.exec(line);
    if (!match) {
      continue;
    }
    const text = match[1].trim();
    const base = slugify(text) || "section";
    const seen = counts.get(base) ?? 0;
    counts.set(base, seen + 1);
    ids.set(text, seen === 0 ? base : `${base}-${seen + 1}`);
  }

  return ids;
}
