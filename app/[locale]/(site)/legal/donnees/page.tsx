import { permanentRedirect } from "next/navigation";

/**
 * The "Gestion des données" document was replaced by "Politique de
 * confidentialité" (content/legal/confidentialite.fr.md), so this URL is kept
 * as a permanent redirect instead of returning a 404 to old links.
 */
export default function LegalDonneesRedirectPage() {
  permanentRedirect("/legal/confidentialite");
}
