"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { exploreUrl } from "@/lib/routes";
import { BrandMarkIcon } from "@/components/ui/icons";

const NAV_ITEMS = [
  { key: "creators", href: "/creators" },
  { key: "pricing", href: "/pricing" },
  { key: "announcement", href: "/announcement" },
  { key: "about", href: "/about" },
] as const;

export function SiteHeader() {
  const t = useTranslations("Common");
  const tNav = useTranslations("Nav");
  const locale = useLocale();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Close the mobile panel when the route changes (render-phase adjustment,
  // the React-recommended alternative to a setState effect).
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handleResize() {
      if (window.innerWidth > 950) setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link
          className="brand"
          href="/"
          aria-label={t("homeAria")}
          onClick={closeMenu}
        >
          <span className="brand-mark" aria-hidden="true">
            <BrandMarkIcon />
          </span>
          <span>
            {t("brand")}
            <small>{t("brandTagline")}</small>
          </span>
        </Link>

        <nav className="nav" aria-label={tNav("mainNavigation")}>
          <a href={exploreUrl(locale)}>{tNav("explore")}</a>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {tNav(item.key)}
            </Link>
          ))}
        </nav>

        <a className="nav-cta" href={exploreUrl(locale)}>
          {t("ctaRead")}
        </a>

        <button
          ref={menuButtonRef}
          className="menu"
          type="button"
          aria-label={open ? t("closeMenu") : t("openMenu")}
          aria-expanded={open}
          aria-controls="mobile-panel"
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            className="menu-open"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <svg
            className="menu-close"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <nav
        className={`mobile-panel${open ? " open" : ""}`}
        id="mobile-panel"
        aria-label={tNav("mobileNavigation")}
      >
        <a href={exploreUrl(locale)} onClick={closeMenu}>
          {tNav("exploreStories")}
        </a>
        <Link href="/creators" onClick={closeMenu}>
          {tNav("creatorSpace")}
        </Link>
        <Link href="/pricing" onClick={closeMenu}>
          {tNav("pricing")}
        </Link>
        <Link href="/announcement" onClick={closeMenu}>
          {tNav("announcement")}
        </Link>
        <Link href="/about" onClick={closeMenu}>
          {tNav("about")}
        </Link>
        <a className="mobile-cta" href={exploreUrl(locale)} onClick={closeMenu}>
          {t("ctaRead")}
        </a>
      </nav>
    </header>
  );
}

