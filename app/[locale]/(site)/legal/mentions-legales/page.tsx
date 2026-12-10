import type { Metadata } from "next";
import { LegalPage, legalMetadata } from "@/components/legal/legal-page";

const SLUG = "mentions-legales" as const;

export async function generateMetadata(): Promise<Metadata> {
  return legalMetadata(SLUG);
}

export default async function LegalMentionsPage() {
  return <LegalPage slug={SLUG} />;
}
