"use client";

import { useEffect } from "react";

export default function IvyPageEffects() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const observedElements = new WeakSet<Element>();
    const revealDelays = new WeakMap<Element, number>();
    let observer: IntersectionObserver | undefined;

    if (!reduceMotion && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const element = entry.target as HTMLElement;
              const direction = element.dataset.reveal;
              const initialTransform =
                direction === "left"
                  ? "translateX(-32px)"
                  : direction === "right"
                    ? "translateX(32px)"
                    : direction === "scale"
                      ? "scale(.96)"
                      : "translateY(28px)";

              element.animate(
                [
                  { opacity: 0, transform: initialTransform },
                  { opacity: 1, transform: "none" },
                ],
                {
                  duration: 700,
                  delay: revealDelays.get(element) ?? 0,
                  easing: "cubic-bezier(.22, 1, .36, 1)",
                },
              );
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
    }

    const revealElement = (element: HTMLElement, index: number) => {
      if (observedElements.has(element)) return;
      observedElements.add(element);

      if (observer) {
        revealDelays.set(element, (index % 4) * 70);
        observer.observe(element);
      }
    };

    const observeRevealElements = (root: ParentNode) => {
      if (root instanceof HTMLElement && root.matches("[data-reveal]")) {
        revealElement(root, 0);
      }

      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element, index) => {
        revealElement(element, index);
      });
    };

    observeRevealElements(document);

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observeRevealElements(node);
        });
      });
    });
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer?.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
