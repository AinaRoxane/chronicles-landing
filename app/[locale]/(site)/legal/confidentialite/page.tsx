import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

const SLUG = "confidentialite" as const;

export async function generateMetadata(): Promise<Metadata> {
  return legalMetadata(SLUG);
}

export default async function LegalConfidentialitePage() {
  return <LegalPage slug={SLUG} />;
}
