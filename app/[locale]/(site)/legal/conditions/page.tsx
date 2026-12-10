import { permanentRedirect } from "next/navigation";

/**
 * `/legal/conditions` was the first URL of the Conditions d'utilisation page.
 * The document itself links to `/legal/conditions-utilisation`, so this route
 * is kept as a permanent redirect (no duplicate content, old links keep working).
 */
export default function LegalConditionsRedirectPage() {
  permanentRedirect("/legal/conditions-utilisation");
}
