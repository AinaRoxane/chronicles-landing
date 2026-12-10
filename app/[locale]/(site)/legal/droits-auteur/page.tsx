import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

const SLUG = "droits-auteur" as const;

export async function generateMetadata(): Promise<Metadata> {
  return legalMetadata(SLUG);
}

export default async function LegalDroitsAuteurPage() {
  return <LegalPage slug={SLUG} />;
}
