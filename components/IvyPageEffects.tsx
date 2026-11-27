"use client";

import { useEffect } from "react";

/**
 * Drives the scroll-reveal animations defined in globals.css.
 * Any element with `data-reveal` ("up" | "left" | "right" | "scale" | "fade" | "zoom")
 * gets `.is-visible` once it scrolls into view. Siblings that reveal together
 * are staggered automatically; `data-reveal-delay="200"` adds an explicit delay.
 */
export default function IvyPageEffects() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("ivy-anim")) return;
    root.classList.add("ivy-ready");

    if (!("IntersectionObserver" in window)) {
      root.classList.remove("ivy-anim");
      return;
    }

    const seen = new WeakSet<Element>();

    const delayFor = (element: HTMLElement) => {
      const explicit = Number(element.dataset.revealDelay ?? 0);
      const parent = element.parentElement;
      if (!parent) return explicit;
      const siblings = Array.from(parent.children).filter((child) =>
        child.hasAttribute("data-reveal"),
      );
      const index = siblings.indexOf(element);
      return explicit + Math.min(Math.max(index, 0), 6) * 110;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.style.setProperty("--ivy-delay", `${delayFor(element)}ms`);
          element.classList.add("is-visible");
          observer.unobserve(element);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    const observe = (scope: ParentNode) => {
      const elements: HTMLElement[] = [];
      if (scope instanceof HTMLElement && scope.matches("[data-reveal]")) elements.push(scope);
      scope.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => elements.push(el));
      elements.forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        observer.observe(el);
      });
    };

    observe(document);

    // Pick up elements rendered later (testimonial pages, submitted form, etc.)
    const mutations = new MutationObserver((records) => {
      records.forEach((record) =>
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observe(node);
        }),
      );
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
