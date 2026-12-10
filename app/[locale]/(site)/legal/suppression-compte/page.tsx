import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

const SLUG = "suppression-compte" as const;

export async function generateMetadata(): Promise<Metadata> {
  return legalMetadata(SLUG);
}

export default async function LegalSuppressionComptePage() {
  return <LegalPage slug={SLUG} />;
}
