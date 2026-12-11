import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { ReactNode } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { loginUrl } from "@/lib/routes";
import { CtaBand } from "@/components/sections/cta-band";
import { MetricsBand } from "@/components/sections/metrics-band";
import {
  BookIcon,
  GlobeIcon,
  HeartIcon,
  LayersIcon,
  LinkIcon,
  MessageIcon,
  PenIcon,
  SparkleIcon,
} from "@/components/ui/icons";
import { TypingWord } from "@/components/ui/typing-word";
import "@/styles/pages/home.css";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadata.home");

  return pageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/",
  });
}

export default async function HomePage() {
  const t = await getTranslations("Home");
  const locale = await getLocale();

  const highlight = (chunks: ReactNode) => (
    <span className="highlight">{chunks}</span>
  );

  return (
    <>
      {/* ===== HERO ===== */}
      <section id="home" className="hero">
        <span className="hero__sparkle hero__sparkle--1" aria-hidden="true">
          <SparkleIcon />
        </span>
        <span className="hero__sparkle hero__sparkle--2" aria-hidden="true">
          <SparkleIcon />
        </span>
        <span className="hero__sparkle hero__sparkle--3" aria-hidden="true">
          <SparkleIcon />
        </span>

        <div className="container">
          <h1 className="hero__title">
            {t.rich("heroTitle", {
              hl: highlight,
              word: (chunks) => (
                <TypingWord
                  className="hero__typing"
                  first={String(chunks)}
                  second={t("heroWordAlt")}
                />
              ),
            })}
          </h1>
          <p className="hero__subtitle">{t("heroSubtitle")}</p>
          <div className="hero__actions">
            <Link href="/creators" className="btn btn--primary">
              {t("heroWrite")}
            </Link>
            <a href={loginUrl(locale)} className="btn btn--outline">
              {t("heroRead")}
            </a>
          </div>
        </div>
      </section>

      {/* ===== METRICS — BD BAND ===== */}
      <MetricsBand
        items={[
          {
            icon: <GlobeIcon />,
            value: t("metricsLanguagesValue"),
            label: t("metricsLanguagesLabel"),
          },
          {
            icon: <LayersIcon />,
            value: t("metricsFormatsValue"),
            label: t("metricsFormatsLabel"),
          },
          {
            icon: <PenIcon />,
            value: t("metricsHumanValue"),
            label: t("metricsHumanLabel"),
          },
          {
            icon: <BookIcon />,
            value: t("metricsStoriesValue"),
            label: t("metricsStoriesLabel"),
          },
        ]}
      />

      {/* ===== MISSION ===== */}
      <section id="mission" className="mission">
        <div className="container">
          <div className="mission__header">
            <span className="eyebrow">{t("missionEyebrow")}</span>
          </div>

          <div className="mission__row">
            <div/>
            <div className="mission__content">
              <h2 className="mission__title">{t("missionTitle")}</h2>
              <div className="mission__body">
                <p>{t("missionBody1")}</p>
                <p>{t("missionBody2")}</p>
                <p>{t("missionBody3")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COMMUNITY ===== */}
      <section id="communaute" className="community">
        <div className="container">
          <div className="community__badge-row">
            <span className="eyebrow">{t("communityEyebrow")}</span>
          </div>

          <div className="community__row">
            <div className="community__content">
              <h2 className="community__title">
                {t.rich("communityTitle", { hl: highlight })}
              </h2>
              <p className="community__intro">{t("communityIntro")}</p>

              <ul className="community__list">
                <li className="community__item">
                  <span className="community__item-title">
                    {t("communityDiscoverTitle")}
                  </span>
                  {" : "}
                  <span className="community__item-text">
                    {t("communityDiscoverText")}
                  </span>
                </li>

                <li className="community__item">
                  <span className="community__item-title">
                    {t("communityExchangeTitle")}
                  </span>
                  {" : "}
                  <span className="community__item-text">
                    {t("communityExchangeText")}
                  </span>
                </li>

                <li className="community__item">
                  <span className="community__item-title">
                    {t("communityShareTitle")}
                  </span>
                  {" : "}
                  <span className="community__item-text">
                    {t("communityShareText")}
                  </span>
                </li>

                <li className="community__item">
                  <span className="community__item-title">
                    {t("communityStayTitle")}
                  </span>
                  {" : "}
                  <span className="community__item-text">
                    {t("communityStayText")}
                  </span>
                </li>
              </ul>
            </div>

            <div className="community__illustration" aria-hidden="true">
              <article className="post-mock">
                <header className="post-mock__head">
                  <span className="post-mock__avatar">:)</span>
                  <span className="post-mock__meta">
                    <span className="post-mock__name" />
                    <span className="post-mock__time" />
                  </span>
                </header>

                <div className="post-mock__photo">
                  <span className="post-mock__sparkle" aria-hidden="true">
                    <SparkleIcon />
                  </span>
                  <svg
                    className="post-mock__cloud post-mock__cloud--left"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                  <svg
                    className="post-mock__cloud post-mock__cloud--right"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                  </svg>
                </div>

                <div className="post-mock__body">
                  <span className="post-mock__line" />
                  <span className="post-mock__line" />
                  <span className="post-mock__line post-mock__line--short" />
                </div>

                <footer className="post-mock__actions">
                  <span className="post-mock__action post-mock__action--active">
                    <HeartIcon />
                  </span>
                  <span className="post-mock__action">
                    <MessageIcon />
                  </span>
                  <span className="post-mock__action">
                    <LinkIcon />
                  </span>
                </footer>
              </article>

              {/* pop-out hearts */}
              
              <span className="post-mock__heart post-mock__heart--2">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
              <span className="post-mock__heart post-mock__heart--3">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
              <span className="post-mock__heart post-mock__heart--6">
                <svg viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how" className="how">
        <div className="how__inner">
          <header className="how__header">
            <h2 className="section-title">
              {t.rich("howTitle", { hl: highlight })}
            </h2>
          </header>

          <div className="how-cards">
            <article className="how-card">
              <header className="how-card__head">
                <span className="how-card__icon" aria-hidden="true">
                  <BookIcon />
                </span>
                <span className="how-card__badge">{t("readersGroup")}</span>
              </header>

              <ol className="how-steps">
                <li className="how-step">
                  <span className="how-step__num">1</span>
                  <div>
                    <h3 className="how-step__title">{t("reader1Title")}</h3>
                    <p className="how-step__text">{t("reader1Text")}</p>
                  </div>
                </li>
                <li className="how-step">
                  <span className="how-step__num">2</span>
                  <div>
                    <h3 className="how-step__title">{t("reader2Title")}</h3>
                    <p className="how-step__text">{t("reader2Text")}</p>
                  </div>
                </li>
                <li className="how-step">
                  <span className="how-step__num">3</span>
                  <div>
                    <h3 className="how-step__title">{t("reader3Title")}</h3>
                    <p className="how-step__text">{t("reader3Text")}</p>
                  </div>
                </li>
              </ol>
            </article>

            <article className="how-card">
              <header className="how-card__head">
                <span className="how-card__icon" aria-hidden="true">
                  <PenIcon />
                </span>
                <span className="how-card__badge">{t("creatorsGroup")}</span>
              </header>

              <ol className="how-steps">
                <li className="how-step">
                  <span className="how-step__num">1</span>
                  <div>
                    <h3 className="how-step__title">{t("creator1Title")}</h3>
                    <p className="how-step__text">{t("creator1Text")}</p>
                  </div>
                </li>
                <li className="how-step">
                  <span className="how-step__num">2</span>
                  <div>
                    <h3 className="how-step__title">{t("creator2Title")}</h3>
                    <p className="how-step__text">
                      {t.rich("creator2Text", {
                        b: (chunks) => <strong>{chunks}</strong>,
                        link: (chunks) => <Link href="/pricing">{chunks}</Link>,
                      })}
                    </p>
                  </div>
                </li>
                <li className="how-step">
                  <span className="how-step__num">3</span>
                  <div>
                    <h3 className="how-step__title">{t("creator3Title")}</h3>
                    <p className="how-step__text">{t("creator3Text")}</p>
                  </div>
                </li>
              </ol>
            </article>
          </div>
        </div>

        <p className="how__note">{t("howNote")}</p>

        <CtaBand
          headingLevel="h3"
          title={t("ctaTitle")}
          text={t("ctaText")}
          button={t("ctaButton")}
        />
      </section>
    </>
  );
}