"use client";

import { useEffect } from "react";

/**
 * Scroll choreography for the new home page: reveals `.reveal` blocks when
 * they enter the viewport (same threshold/rootMargin as the prototype).
 * Elements are revealed once and then unobserved. Under reduced-motion the
 * CSS already shows everything, so we simply mark them as `in`.
 */
export function ScrollReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(".home-page .reveal"),
    );

    if (elements.length === 0) return;

    const revealAll = () => {
      for (const element of elements) element.classList.add("in");
    };

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.13, rootMargin: "0px 0px -45px 0px" },
    );

    for (const element of elements) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return null;
}
