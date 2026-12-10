import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

const SLUG = "conditions-createurs" as const;

export async function generateMetadata(): Promise<Metadata> {
  return legalMetadata(SLUG);
}

export default async function LegalConditionsCreateursPage() {
  return <LegalPage slug={SLUG} />;
}
