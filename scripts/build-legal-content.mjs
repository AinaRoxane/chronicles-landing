/**
 * Generates `src/content/legal.generated.ts` from the Markdown documents in
 * `content/`.
 *
 * Why: the legal pages are prerendered, and on some CI/CD builders (Vercel)
 * the working directory during prerender is not the repository root, so
 * reading `content/**` with `node:fs` at build time fails with ENOENT.
 * Bundling the text into a TS module removes that dependency entirely: the
 * pages import a string, no filesystem access happens at build or runtime.
 *
 * The Markdown files stay the single source of truth. Run this before
 * `next build` (wired as `prebuild`) or manually with `npm run content:build`.
 * If `content/` is absent (e.g. a build context that ships only the app), the
 * existing generated file is kept so the build still succeeds.
 */
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const CONTENT_DIR = path.join(ROOT, "content");
const OUTPUT = path.join(ROOT, "src", "content", "legal.generated.ts");
const MARKDOWN_EXT = ".fr.md";

/** Every `*.fr.md` under `content/`, keyed by its path without the extension. */
async function collect(dir, prefix = "") {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const docs = {};

  for (const entry of entries) {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      Object.assign(docs, await collect(path.join(dir, entry.name), relative));
      continue;
    }
    if (!entry.name.endsWith(MARKDOWN_EXT)) {
      continue;
    }
    const key = relative.slice(0, -MARKDOWN_EXT.length);
    docs[key] = await readFile(path.join(dir, entry.name), "utf8");
  }

  return docs;
}

const docs = await collect(CONTENT_DIR);
const keys = Object.keys(docs).sort();

if (keys.length === 0) {
  console.warn(
    "[legal-content] no content/**/*.fr.md found — keeping the existing generated file",
  );
  process.exit(0);
}

const entries = keys
  .map((key) => `  ${JSON.stringify(key)}: ${JSON.stringify(docs[key])},`)
  .join("\n");

const output = `// AUTO-GENERATED FILE — do not edit by hand.
// Source: content/**/*.fr.md · regenerate with \`npm run content:build\`.
// See scripts/build-legal-content.mjs for why this exists (prerender-safe bundling).
export const LEGAL_MARKDOWN: Record<string, string> = {
${entries}
};
`;

await mkdir(path.dirname(OUTPUT), { recursive: true });
const previous = await readFile(OUTPUT, "utf8").catch(() => "");
if (previous !== output) {
  await writeFile(OUTPUT, output, "utf8");
  console.log(`[legal-content] wrote ${path.relative(ROOT, OUTPUT)} (${keys.length} documents)`);
} else {
  console.log(`[legal-content] ${keys.length} documents, no change`);
}
