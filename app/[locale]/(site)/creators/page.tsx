/* eslint-disable @next/next/no-img-element -- Static marketing assets sized by
   CSS; heavy images are pre-converted to WebP in public/images. */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { contactMailto, socialLinks, studioUrl } from "@/lib/routes";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  DocumentLinesIcon,
  EnvelopeIcon,
  FacebookGlyphIcon,
  GenreDramaIcon,
  GenreHistoryIcon,
  ImagePictureIcon,
  PhoneIcon,
  ShieldCheckIcon,
  SingleUserIcon,
  TagIcon,
  TikTokGlyphIcon,
} from "@/components/ui/icons";
import "@/styles/pages/creators.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata.creators");

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/creators",
  });
}

const OFFER_ITEMS = [
  { key: "offer1", Icon: GenreHistoryIcon, soon: false },
  { key: "offer2", Icon: TagIcon, soon: true },
  { key: "offer3", Icon: GenreDramaIcon, soon: false },
  { key: "offer4", Icon: PhoneIcon, soon: true },
] as const;

const ENGAGEMENT_ITEMS = [
  { key: "engagements1", Icon: ShieldCheckIcon },
  { key: "engagements2", Icon: ImagePictureIcon },
  { key: "engagements3", Icon: DocumentLinesIcon },
  { key: "engagements4", Icon: SingleUserIcon },
] as const;

const RULE_ITEMS = [1, 2, 3, 4] as const;
const REVEAL_DELAYS = ["", " delay-1", " delay-2"] as const;

export default async function CreatorsPage() {
  const t = await getTranslations("Creators");

  const em = (chunks: ReactNode) => <em>{chunks}</em>;
  const strong = (chunks: ReactNode) => <strong>{chunks}</strong>;

  return (
    <div className="creators-page">
      {/* ===== HERO ===== */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">{t.rich("title", { em })}</h1>
            <p className="hero-lead">{t("lead")}</p>
            <div className="hero-actions">
              <a className="button" href={studioUrl()}>
                {t("primaryCta")}
              </a>
              <Link className="button secondary" href="/pricing">
                {t("secondaryCta")}
              </Link>
            </div>
            <p className="hero-note">
              <span className="mark" aria-hidden="true">
                ✳
              </span>
              <span>{t.rich("heroNote", { b: strong })}</span>
            </p>
          </div>
          <div className="hero-art">
            <img
              src="/images/creators/creator-banner.webp"
              alt={t("heroImageAlt")}
              width={1345}
              height={1169}
            />
          </div>
        </div>
      </section>

      {/* ===== QUI PEUT REJOINDRE — MANIFESTO ===== */}
      <section className="manifesto" aria-labelledby="join-title">
        <svg
          className="manifesto-top-wave"
          viewBox="0 0 1440 55"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0h1440v27c-80 12-170 2-350-5s-330-13-530 7-370 20-560 0V0Z"
            fill="#fff"
          />
        </svg>
        <div className="wrap manifesto-inner">
          <div className="reveal manifesto-side">
            <span className="manifesto-index">{t("manifestoIndex")}</span>
          </div>
          <div className="reveal delay-1">
            <h2 id="join-title">{t.rich("manifestoTitle", { em })}</h2>
            <p className="manifesto-note">{t("manifestoNote")}</p>
          </div>
        </div>
        <svg
          className="manifesto-wave"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 35c220-20 360 20 580 8s360-30 560-10 260 18 300 7v30H0Z"
            fill="#fff"
          />
        </svg>
      </section>

      {/* ===== CE QUE LA PLATEFORME T'OFFRE ===== */}
      <section className="section offer" aria-labelledby="offer-title">
        <div className="wrap">
          <div className="section-top">
            <div className="reveal">
              <h2 id="offer-title">{t.rich("offerTitle", { em })}</h2>
            </div>
            <p className="reveal delay-1">{t("offerLead")}</p>
          </div>

          <div className="offer-grid">
            {OFFER_ITEMS.map(({ key, Icon, soon }, index) => (
              <article
                className={`offer-item reveal${REVEAL_DELAYS[index % 3]}`}
                key={key}
              >
                <Icon />
                <h3>{t(`${key}Title`)}</h3>
                {soon ? <span className="soon">{t("offerSoon")}</span> : null}
                <p>{t(`${key}Text`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COMMENT S'INSCRIRE ===== */}
      <section className="signup" id="inscription" aria-labelledby="signup-title">
        <img
          className="signup-baobab"
          src="/images/home/baobab.webp"
          alt=""
          aria-hidden="true"
          width={1410}
          height={2000}
          loading="lazy"
        />
        <div className="wrap signup-grid">
          <div className="reveal">
            <h2 id="signup-title">{t.rich("signupTitle", { em })}</h2>
            <p className="signup-intro">{t("signupIntro")}</p>
          </div>
          <div className="reveal delay-1">
            <div className="signup-list">
              <div className="signup-item">
                <b>01</b>
                <div>
                  <h3>{t("signup1Title")}</h3>
                </div>
              </div>
              <div className="signup-item">
                <b>02</b>
                <div>
                  <h3>{t("signup2Title")}</h3>
                  <p>{t("signup2Text")}</p>
                </div>
              </div>
            </div>

            <div className="signup-reach">
              <span className="signup-label">{t("signupReachLabel")}</span>
              <div className="signup-channels">
                <a
                  className="channel"
                  href={socialLinks.facebook || "https://www.facebook.com/"}
                  target="_blank"
                  rel="noopener"
                  aria-label={t("signupFacebookAria")}
                >
                  <FacebookGlyphIcon />
                </a>
                <a
                  className="channel"
                  href={socialLinks.tiktok || "https://www.tiktok.com/"}
                  target="_blank"
                  rel="noopener"
                  aria-label={t("signupTiktokAria")}
                >
                  <TikTokGlyphIcon />
                </a>
                <a
                  className="channel"
                  href={contactMailto()}
                  aria-label={t("signupEmailAria")}
                >
                  <EnvelopeIcon />
                </a>
              </div>
            </div>

            <p className="signup-note">{t.rich("signupNote", { b: strong })}</p>
          </div>
        </div>
        <svg
          className="signup-wave"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 35c220-20 360 20 580 8s360-30 560-10 260 18 300 7v30H0Z"
            fill="#f5f7fc"
          />
        </svg>
      </section>

      {/* ===== LES RÈGLES DU JEU ===== */}
      <section className="rules" id="regles" aria-labelledby="rules-title">
        <div className="wrap">
          <div className="section-top">
            <div className="reveal">
              <h2 id="rules-title">{t.rich("rulesTitle", { em })}</h2>
            </div>
            <p className="reveal delay-1">{t("rulesLead")}</p>
          </div>

          <div className="rules-rows">
            {/* Encourage — illustration left / content right */}
            <article className="rule-row reveal">
              <div className="rule-illustration">
                <img
                  src="/images/home/people-writing.webp"
                  alt={t("encourageImageAlt")}
                  width={1515}
                  height={1038}
                  loading="lazy"
                />
              </div>
              <div className="rule-content">
                <div className="rule-head">
                  <h3 className="rule-heading">
                    {t.rich("encourageHeading", { em })}
                  </h3>
                </div>
                <div className="rule-list">
                  {RULE_ITEMS.map((item) => (
                    <div className="rule-point" key={item}>
                      <b>*</b>
                      <div>
                        <strong>{t(`encourage${item}Title`)}</strong>
                        <p>{t(`encourage${item}Text`)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            {/* Refuse — content left / illustration right (mobile: illustration first) */}
            <article className="rule-row alt reveal delay-1">
              <div className="rule-content">
                <div className="rule-head">
                  <h3 className="rule-heading">
                    {t.rich("refuseHeading", { em })}
                  </h3>
                </div>
                <div className="rule-list">
                  {RULE_ITEMS.map((item) => (
                    <div className="rule-point no" key={item}>
                      <b>*</b>
                      <div>
                        <strong>{t(`refuse${item}Title`)}</strong>
                        <p>{t(`refuse${item}Text`)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rule-illustration">
                <img
                  src="/images/home/woman-reading.webp"
                  alt={t("refuseImageAlt")}
                  width={1395}
                  height={1127}
                  loading="lazy"
                />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== NOS ENGAGEMENTS ===== */}
      <section
        className="engagements"
        id="engagements"
        aria-labelledby="engagements-title"
      >
        <svg
          className="engagements-top-wave"
          viewBox="0 0 1440 55"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0h1440v27c-80 12-170 2-350-5s-330-13-530 7-370 20-560 0V0Z"
            fill="#f5f7fc"
          />
        </svg>
        <div className="wrap">
          <div className="section-top">
            <div className="reveal">
              <h2 id="engagements-title">
                {t.rich("engagementsTitle", { em })}
              </h2>
            </div>
            <p className="reveal delay-1">{t("engagementsLead")}</p>
          </div>

          <div className="offer-grid">
            {ENGAGEMENT_ITEMS.map(({ key, Icon }, index) => (
              <article
                className={`offer-item reveal${REVEAL_DELAYS[index % 3]}`}
                key={key}
              >
                <Icon />
                <h3>{t(`${key}Title`)}</h3>
                <p>{t(`${key}Text`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CLOSING CTA ===== */}
      <section className="end" aria-labelledby="end-title">
        <svg
          className="end-top-wave"
          viewBox="0 0 1440 55"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0h1440v27c-80 12-170 2-350-5s-330-13-530 7-370 20-560 0V0Z"
            fill="#fff"
          />
        </svg>
        <div className="wrap end-inner">
          <h2 id="end-title">{t.rich("endTitle", { em })}</h2>
          <p>{t("endText")}</p>
          <div className="end-actions">
            <a className="button" href={studioUrl()}>
              {t("endCta")}
            </a>
          </div>
        </div>
        <svg
          className="end-wave"
          viewBox="0 0 1440 55"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 30c190-20 350 8 560 0s330-22 530-7 270 17 350 5v27H0Z"
            fill="#101522"
          />
        </svg>
      </section>

      <ScrollReveal />
    </div>
  );
}


