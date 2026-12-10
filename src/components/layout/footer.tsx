import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { exploreUrl, feedbackMailto, socialLinks, studioUrl } from "@/lib/routes";
import { FacebookIcon, TikTokIcon } from "@/components/ui/icons";

export async function Footer() {
  const t = await getTranslations("Footer");
  const common = await getTranslations("Common");
  const locale = await getLocale();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__content">
          <div className="footer__brand">
            <h3>
              {common("brand")}
              <span className="footer__badge">{common("beta")}</span>
            </h3>
            <p>{t("tagline")}</p>
            <div className="footer__socials">
              <a href={socialLinks.tiktok || "#"} aria-label={t("tiktok")}>
                <TikTokIcon />
              </a>
              <a href={socialLinks.facebook || "#"} aria-label={t("facebook")}>
                <FacebookIcon />
              </a>
            </div>
          </div>

          <div className="footer__col">
            <h4>{t("chronicles")}</h4>
            <ul>
              <li>
                <a href={exploreUrl(locale)}>{t("explore")}</a>
              </li>
              <li>
                <a href={studioUrl()}>{t("studio")}</a>
              </li>
              <li>
                <Link href="/about">{t("about")}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>{t("legal")}</h4>
            <ul>
              <li>
                <Link href="/legal/mentions-legales">{t("mentions")}</Link>
              </li>
              <li>
                <Link href="/legal/conditions-utilisation">{t("terms")}</Link>
              </li>
              <li>
                <Link href="/legal/confidentialite">{t("privacy")}</Link>
              </li>
              <li>
                <Link href="/legal/charte-contenu">{t("charter")}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>{t("creators")}</h4>
            <ul>
              <li>
                <Link href="/legal/conditions-createurs">{t("creatorTerms")}</Link>
              </li>
              <li>
                <Link href="/legal/droits-auteur">{t("authorRights")}</Link>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>{t("help")}</h4>
            <ul>
              <li>
                <a href={feedbackMailto()}>{t("contact")}</a>
              </li>
              <li>
                <Link href="/legal/charte-contenu#5-signaler-un-contenu">
                  {t("report")}
                </Link>
              </li>
              <li>
                <Link href="/legal/suppression-compte">{t("deleteAccount")}</Link>
              </li>
              <li>
                <Link href="/legal/confidentialite#11-cookies-et-traceurs">
                  {t("cookies")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>{t("copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
