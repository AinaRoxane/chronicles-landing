import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { LegalDocument } from "@/components/legal/legal-document";
import { hasPlaceholders, loadLegalDocument, type LegalSlug } from "@/lib/legal";
import { SITE_NAME } from "@/lib/seo";
import "@/styles/pages/legal.css";

const SLUG: LegalSlug = "conditions";

/**
 * The page stays `noindex` while the document still contains square-bracket
 * placeholders ("[À DÉCIDER", "[adresse"…). Nothing is filled in here: the
 * legal text is the source of truth and lives in content/legal/*.fr.md.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Legal");
  const markdown = await loadLegalDocument(SLUG);

  return {
    title: `${t("conditionsTitle")} | ${SITE_NAME}`,
    description: t("conditionsDescription"),
    ...(hasPlaceholders(markdown)
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

export default async function LegalConditionsPage() {
  const markdown = await loadLegalDocument(SLUG);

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