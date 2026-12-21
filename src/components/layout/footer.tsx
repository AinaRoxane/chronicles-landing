import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { exploreUrl, feedbackMailto, studioUrl } from "@/lib/routes";

export async function Footer() {
  const t = await getTranslations("Footer");
  const common = await getTranslations("Common");
  const locale = await getLocale();

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-main">
          <div>
            <Link
              className="footer-brand"
              href="/"
              aria-label={common("homeAria")}
            >
              <span className="footer-brand-top">
                {common("brand")}{" "}
                <em className="beta-badge">{common("beta")}</em>
              </span>
              <small>{common("brandTagline")}</small>
            </Link>
            <p className="footer-desc">{t("tagline")}</p>
          </div>

          <div className="footer-links">
            <div className="footer-col">
              <strong>{t("chronicles")}</strong>
              <a href={exploreUrl(locale)}>{t("explore")}</a>
              <a href={studioUrl()}>{t("studio")}</a>
              <Link href="/about">{t("about")}</Link>
            </div>

            <div className="footer-col">
              <strong>{t("legal")}</strong>
              <Link href="/legal/mentions-legales">{t("mentions")}</Link>
              <Link href="/legal/conditions-utilisation">{t("terms")}</Link>
              <Link href="/legal/confidentialite">{t("privacy")}</Link>
              <Link href="/legal/charte-contenu">{t("charter")}</Link>
            </div>

            <div className="footer-col">
              <strong>{t("creators")}</strong>
              <Link href="/legal/conditions-createurs">
                {t("creatorTerms")}
              </Link>
              <Link href="/legal/droits-auteur">{t("authorRights")}</Link>
            </div>

            <div className="footer-col">
              <strong>{t("help")}</strong>
              <a href={feedbackMailto()}>{t("contact")}</a>
              <Link href="/legal/charte-contenu#5-signaler-un-contenu">
                {t("report")}
              </Link>
              <Link href="/legal/suppression-compte">
                {t("deleteAccount")}
              </Link>
              <Link href="/legal/confidentialite#11-cookies-et-traceurs">
                {t("cookies")}
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t("copyright")}</span>
          <span>{t("bottomTagline")}</span>
        </div>
      </div>
    </footer>
  );
}

