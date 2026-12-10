import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LegalDocument } from "@/components/legal/legal-document";
import {
  LEGAL_DOCUMENTS,
  hasPlaceholders,
  loadLegalDocument,
  type LegalSlug,
} from "@/lib/legal";
import { SITE_NAME } from "@/lib/seo";
import "@/styles/pages/legal.css";

/**
 * Metadata for one legal document.
 *
 * The page stays `noindex` while the document still contains square-bracket
 * placeholders ("[À DÉCIDER", "[adresse"…). Nothing is filled in here: the
 * legal text is the source of truth and lives in `content/**`.
 */
export async function legalMetadata(slug: LegalSlug): Promise<Metadata> {
  const t = await getTranslations("Legal");
  const doc = LEGAL_DOCUMENTS[slug];
  const markdown = await loadLegalDocument(slug);

  return {
    title: `${t(doc.titleKey)} | ${SITE_NAME}`,
    description: t(doc.descriptionKey),
    ...(hasPlaceholders(markdown)
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

/** Renders one legal document inside the shared site chrome. */
export async function LegalPage({ slug }: { slug: LegalSlug }) {
  const markdown = await loadLegalDocument(slug);

  return (
    <section className="legal-page">
      <div className="container">
        <article className="legal-page__inner">
          <LegalDocument markdown={markdown} />
        </article>
      </div>
    </section>
  );
}
