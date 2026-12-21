/* eslint-disable @next/next/no-img-element -- Static marketing assets sized by
   CSS; heavy images are pre-converted to WebP in public/images/home. */
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";
import { exploreUrl } from "@/lib/routes";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import {
  GenreActionIcon,
  GenreComedyIcon,
  GenreDramaIcon,
  GenreFantasyIcon,
  GenreHistoryIcon,
  GenreHorrorIcon,
  GenreRomanceIcon,
  GenreSciFiIcon,
  GenreSliceOfLifeIcon,
  GenreThrillerIcon,
} from "@/components/ui/icons";
import "@/styles/pages/home.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata.home");

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/",
  });
}

const GENRES = [
  { key: 1, Icon: GenreFantasyIcon },
  { key: 2, Icon: GenreRomanceIcon },
  { key: 3, Icon: GenreSliceOfLifeIcon },
  { key: 4, Icon: GenreThrillerIcon },
  { key: 5, Icon: GenreActionIcon },
  { key: 6, Icon: GenreDramaIcon },
  { key: 7, Icon: GenreSciFiIcon },
  { key: 8, Icon: GenreHistoryIcon },
  { key: 9, Icon: GenreComedyIcon },
  { key: 10, Icon: GenreHorrorIcon },
] as const;

const ITEMS = [1, 2, 3, 4] as const;
const POINTS = [1, 2, 3] as const;
const REVEAL_DELAYS = ["", " delay-1", " delay-2"] as const;
const TRUST_DELAYS = ["", " delay-1", " delay-2", " delay-3"] as const;

export default async function HomePage() {
  const t = await getTranslations("Home");
  const locale = await getLocale();

  const em = (chunks: ReactNode) => <em>{chunks}</em>;
  const explore = exploreUrl(locale);

  return (
    <div className="home-page">
      {/* ===== HERO ===== */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">{t.rich("heroTitle", { em })}</h1>
            <p className="hero-lead">{t("heroLead")}</p>
            <div className="hero-actions">
              <a className="button" href={explore}>
                {t("heroExplore")}{" "}
                <span className="arrow" aria-hidden="true" />
              </a>
              <Link className="button secondary" href="/creators">
                {t("heroCreator")}{" "}
                <span className="arrow" aria-hidden="true" />
              </Link>
            </div>
            <p className="hero-values">
              <span>{t("heroValue1")}</span>
              <span>{t("heroValue2")}</span>
              <span>{t("heroValue3")}</span>
              <span>{t("heroValue4")}</span>
            </p>
          </div>
          <div className="hero-art">
            <img
              src="/images/home/hero-banner.png"
              alt={t("heroImageAlt")}
              width={1444}
              height={1089}
            />
          </div>
        </div>
      </section>

      {/* ===== MANIFESTO ===== */}
      <section className="manifesto">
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
            <img
              className="manifesto-boyband"
              src="/images/home/boy-band.png"
              alt={t("manifestoBoybandAlt")}
              width={398}
              height={660}
            />
          </div>
          <div className="reveal delay-1">
            <h2>{t.rich("manifestoTitle", { em })}</h2>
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

      {/* ===== GENRES ===== */}
      <section className="section genres">
        <div className="wrap">
          <div className="section-top">
            <div className="reveal">
              <h2>{t.rich("genresTitle", { em })}</h2>
            </div>
            <p className="reveal delay-1">{t("genresLead")}</p>
          </div>
          <div className="genre-grid">
            {GENRES.map(({ key, Icon }, index) => (
              <article
                className={`genre reveal${REVEAL_DELAYS[index % 3]}`}
                key={key}
              >
                <Icon />
                <h3>{t(`genre${key}Title`)}</h3>
                <p>{t(`genre${key}Text`)}</p>
              </article>
            ))}
          </div>
          <div className="genre-footer reveal">
            <p>{t("genresFooterText")}</p>
            <a className="button secondary" href={explore}>
              {t("genresFooterCta")}{" "}
              <span className="arrow" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* ===== CREATOR INVITATION ===== */}
      <section className="creator">
        <img
          className="creator-baobab"
          src="/images/home/baobab.webp"
          alt=""
          aria-hidden="true"
          width={1410}
          height={2000}
          loading="lazy"
        />
        <div className="wrap creator-grid">
          <div className="reveal">
            <h2>{t.rich("creatorTitle", { em })}</h2>
            <p className="creator-intro">{t("creatorIntro")}</p>
            <div className="creator-actions">
              <Link className="button" href="/creators">
                {t("creatorCtaPrimary")}{" "}
                <span className="arrow" aria-hidden="true" />
              </Link>
              <Link
                className="button secondary"
                href="/legal/conditions-createurs"
              >
                {t("creatorCtaSecondary")}
              </Link>
            </div>
          </div>
          <div className="creator-list reveal delay-1">
            {ITEMS.map((item) => (
              <div className="creator-item" key={item}>
                <b>*</b>
                <div>
                  <h3>{t(`creator${item}Title`)}</h3>
                  <p>{t(`creator${item}Text`)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <svg
          className="creator-wave"
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 35c220-20 360 20 580 8s360-30 560-10 260 18 300 7v30H0Z"
            fill="#eaf0ff"
          />
        </svg>
      </section>

      {/* ===== COMMUNITY ===== */}
      <section className="section community">
        <div className="wrap community-grid">
          <div className="community-copy reveal">
            <h2>{t.rich("communityTitle", { em })}</h2>
            <p>{t("communityIntro")}</p>
            <div className="community-list">
              {ITEMS.map((item) => (
                <div className="community-item" key={item}>
                  <b>*</b>
                  <div>
                    <h3>{t(`community${item}Title`)}</h3>
                    <p>{t(`community${item}Text`)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="community-art reveal delay-1">
            <img
              src="/images/home/share-reading.webp"
              alt={t("communityImageAlt")}
              width={1055}
              height={1491}
              loading="lazy"
            />
          </div>
        </div>
        <svg
          className="community-wave"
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

      {/* ===== MISSION ===== */}
      <section className="section mission">
        <div className="wrap mission-inner">
          <aside className="mission-side reveal">
            <span className="big-mark">✳</span>
            <p>
              {t("missionConvictionLabel")}
              <br />
              {t("missionConvictionText")}
            </p>
          </aside>
          <div className="mission-copy reveal delay-1">
            <h2>{t.rich("missionTitle", { em })}</h2>
            <p>{t("missionBody1")}</p>
            <p>{t("missionBody2")}</p>
            <p>{t("missionBody3")}</p>
            <div className="language-line">
              <span>{t("missionLanguagesLabel")}</span>
              <b>{t("missionLanguage1")}</b>
              <b>{t("missionLanguage2")}</b>
              <b>{t("missionLanguage3")}</b>
              <b>{t("missionLanguage4")}</b>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STEPS ===== */}
      <section className="section steps-section">
        <svg
          className="steps-top-wave"
          viewBox="0 0 1440 58"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0h1440v20c-120 22-270 30-450 14-175-15-285-10-450 10-180 22-330 14-540-10V0Z"
            fill="#fff"
          />
        </svg>
        <div className="wrap">
          <div className="section-top">
            <div className="reveal">
              <h2>{t.rich("stepsTitle", { em })}</h2>
            </div>
            <p className="reveal delay-1">{t("stepsLead")}</p>
          </div>

          <div className="steps-rows">
            {/* 01 — illustration left / content right */}
            <article className="step-row reveal">
              <div className="step-illustration">
                <img
                  src="/images/home/woman-reading.webp"
                  alt={t("stepReadImageAlt")}
                  width={1395}
                  height={1127}
                  loading="lazy"
                />
              </div>
              <div className="step-content">
                <div className="step-head">
                  <div className="step-title">
                    <h3>{t.rich("stepReadTitle", { em })}</h3>
                  </div>
                </div>
                <div className="step-list">
                  {POINTS.map((point) => (
                    <div className="step-point" key={point}>
                      <b>{`0${point}`}</b>
                      <div>
                        <strong>{t(`stepRead${point}Title`)}</strong>
                        <p>{t(`stepRead${point}Text`)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="step-actions">
                  <a className="button secondary" href={explore}>
                    {t("stepReadCta")}{" "}
                    <span className="arrow" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>

            {/* 02 — content left / illustration right (desktop) */}
            <article className="step-row alt reveal delay-1">
              <div className="step-content">
                <div className="step-head">
                  <div className="step-title">
                    <h3>{t.rich("stepWriteTitle", { em })}</h3>
                  </div>
                </div>
                <div className="step-list">
                  {POINTS.map((point) => (
                    <div className="step-point" key={point}>
                      <b>{`0${point}`}</b>
                      <div>
                        <strong>{t(`stepWrite${point}Title`)}</strong>
                        <p>{t(`stepWrite${point}Text`)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="step-actions">
                  <Link className="button" href="/creators">
                    {t("stepWriteCta")}{" "}
                    <span className="arrow" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="step-illustration">
                <img
                  src="/images/home/people-writing.webp"
                  alt={t("stepWriteImageAlt")}
                  width={1515}
                  height={1038}
                  loading="lazy"
                />
              </div>
            </article>
          </div>
        </div>
        <svg
          className="steps-wave"
          viewBox="0 0 1440 76"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 40c210-24 370 18 590 8s370-32 570-12 240 22 280 10v30H0Z"
            fill="#fff"
          />
        </svg>
      </section>

      {/* ===== TRUST ===== */}
      <section className="section trust">
        <div className="wrap">
          <div className="section-top">
            <div className="reveal">
              <h2>{t.rich("trustTitle", { em })}</h2>
            </div>
            <p className="reveal delay-1">{t("trustLead")}</p>
          </div>
          <div className="trust-grid">
            {ITEMS.map((item) => (
              <article
                className={`trust-item reveal${TRUST_DELAYS[item - 1]}`}
                key={item}
              >
                <h3>{t(`trust${item}Title`)}</h3>
                <p>{t(`trust${item}Text`)}</p>
              </article>
            ))}
          </div>
          <div className="trust-foot reveal">
            <p>{t("trustFoot")}</p>
            <div className="trust-links">
              <Link href="/legal/conditions-utilisation">
                {t("trustLink1")}
              </Link>
              <Link href="/legal/droits-auteur">{t("trustLink2")}</Link>
              <Link href="/legal/charte-contenu">{t("trustLink3")}</Link>
              <Link href="/legal/confidentialite">{t("trustLink4")}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== END CTA ===== */}
      <section className="end">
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
          <h2>{t("endTitle")}</h2>
          <p>{t("endText")}</p>
          <div className="end-actions">
            <a className="button" href={explore}>
              {t("endCtaPrimary")}{" "}
              <span className="arrow" aria-hidden="true" />
            </a>
            <Link className="button secondary" href="/creators">
              {t("endCtaSecondary")}{" "}
              <span className="arrow" aria-hidden="true" />
            </Link>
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



