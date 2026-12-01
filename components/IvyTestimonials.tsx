"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data";
import type { IvybridgeTestimonialData } from "@/data";

const PER_PAGE = 3;
const AUTOPLAY_MS = 5000;

function CapIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-[38px] w-[38px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.400"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 8 3 18l21 10 21-10L24 8Z" />
      <path d="M11 23v10c0 3 6 6 13 6s13-3 13-6V23" />
      <path d="M45 18v12" />
    </svg>
  );
}

function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="flex items-center gap-1" aria-label={label}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="h-[22px] w-[22px] text-[#e39b14]"
          fill={i < rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.800"
          strokeLinejoin="round"
        >
          <path d="m12 2.500 2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.300l-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9L12 2.500Z" />
        </svg>
      ))}
    </div>
  );
}

function QuoteMark() {
  return (
    <svg viewBox="0 0 64 52" className="h-[34px] w-[42px] text-[#ecd5d8]" fill="currentColor" aria-hidden="true">
      <path d="M64 22C64 38 56 48 40 52v-9c8-3 11-8 11-13H40V0h24v22Z" />
      <path d="M26 22C26 38 18 48 2 52v-9c8-3 11-8 11-13H2V0h24v22Z" />
    </svg>
  );
}

export default function IvyTestimonials() {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const testimonials: IvybridgeTestimonialData = site.testimonial;
  const pages = Array.from(
    { length: Math.ceil(testimonials.items.length / PER_PAGE) },
    (_, i) => testimonials.items.slice(i * PER_PAGE, i * PER_PAGE + PER_PAGE),
  );
  const pageCount = pages.length;

  // Autoplay only when motion is allowed and the section is on screen
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && !reduceMotion),
      { rootMargin: "-20% 0px -20% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const playing = inView && !paused && pageCount > 1;

  // Restarts on every page change, so a manual dot click gets a full interval
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      setPage((current) => (current + 1) % pageCount);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [playing, page, pageCount]);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative isolate overflow-hidden bg-white py-12 sm:py-14 lg:py-[3.5vw]"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-[3vw]">
        {/* Heading */}
        <div data-reveal="scale" className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <span className="ivy-line ivy-line-center hidden h-px w-[56px] bg-[#f0d28a] sm:block lg:w-[80px]" />
            <span className="flex items-center gap-3 text-[16px] font-medium text-[#7a0d1c] sm:text-[22px]">
              <CapIcon />
              {testimonials.eyebrow}
            </span>
            <span className="ivy-line ivy-line-center hidden h-px w-[56px] bg-[#f0d28a] sm:block lg:w-[80px]" />
          </div>

          <h2 className="mt-2 font-serif lg:text-[48px] text-[32px] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1e1a1c]">
            {testimonials.titlePrefix}{" "}
            <span className="text-[#7a0d1c]">{testimonials.titleAccent}</span>
          </h2>

          <p className="mt-3 max-w-[900px] text-[14px] leading-[1.6] text-[#3a3d4a] sm:text-[18px]">
            {testimonials.description}
          </p>
        </div>

        {/* Cards (autoplay pauses on hover / keyboard focus) */}
        <div
          key={page}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          aria-live={playing ? "off" : "polite"}
          className="mt-9 flex w-full flex-nowrap gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:overflow-visible lg:gap-[2.2vw] lg:pb-0"      >
          {pages[page]?.map((t) => (
            <article
              key={t.id}
              data-reveal="up"
                className="group relative flex h-full w-full min-w-0 basis-full flex-none snap-center flex-col rounded-[10px] border border-[#b5485a] bg-white px-6 pb-8 pt-6 shadow-[0_8px_24px_rgba(122,13,28,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(122,13,28,0.12)] lg:w-auto lg:min-w-0 lg:basis-auto lg:px-[1.9vw] lg:pt-[1.5vw]"  >
              <div className="flex items-start justify-between">
                <Stars
                  rating={t.rating}
                  label={testimonials.labels.rating.replace("{rating}", String(t.rating))}
                />
                <span className="transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                  <QuoteMark />
                </span>
              </div>

              <p className="mt-4 min-h-[6em] text-[16px] leading-[1.5] text-[#1e1a1c] sm:text-[clamp(16px,1.3vw,21px)]">
                {t.quote}
              </p>

              <div className="mt-5 border-t border-[#e3dede] pt-5">
                <div className="flex items-center gap-4">
                  <span className="relative h-[66px] w-[66px] shrink-0 overflow-hidden rounded-full border-2 border-[#e0a526] bg-[#f4eeee]">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="66px"
                      className="object-cover object-top"
                    />
                  </span>
                  <span aria-hidden="true" className="h-[52px] w-[3px] shrink-0 bg-[#e0a526]" />
                  <div>
                    <p className="font-serif text-[21px] font-bold leading-[1.15] text-[#7a0d1c] sm:text-[clamp(20px,1.65vw,26px)]">
                      {t.name}
                    </p>
                    <p className="mt-0.5 text-[14px] text-[#2c2a2d] sm:text-[17px]">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom tab */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-1/2 h-[6px] w-[50%] -translate-x-1/2 rounded-t-[5px] bg-[#7a0d1c] transition-all duration-300 group-hover:w-[70%]"
              />
            </article>
          ))}
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-2.5"         role="tablist" aria-label={testimonials.labels.pages}>
          {pages.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === page}
              aria-label={testimonials.labels.page.replace("{page}", String(i + 1))}
              onClick={() => setPage(i)}
              className={`relative h-[11px] overflow-hidden rounded-full transition-all duration-300 ${
                i === page ? "w-[36px] bg-[#e7c9ce]" : "w-[11px] bg-[#d9d9de] hover:bg-[#b9b9c0]"
              }`}
            >
              {i === page && (
                <span
                  key={page}
                  aria-hidden="true"
                  className={`ivy-progress absolute inset-0 rounded-full bg-[#7a0d1c] ${
                    playing ? "" : "ivy-progress-paused"
                  }`}
                  style={{ animationDuration: `${AUTOPLAY_MS}ms` }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
