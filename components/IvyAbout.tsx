import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/data";
import type { IvybridgeAboutData } from "@/data";
import type { AboutHighlightIcon } from "@/types/ivybridge";

const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.200,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-[50px] w-[50px] shrink-0 text-[#7a0d1c]",
};

const highlightIcons: Record<AboutHighlightIcon, ReactNode> = {
  mission: (
    <svg {...iconProps} aria-hidden="true">
      <path d="M4 18h15c3 0 5 2 5 5v17c0-3-2-5-5-5H4V18Z" />
      <path d="M44 18H29c-3 0-5 2-5 5v17c0-3 2-5 5-5h15V18Z" />
      <path d="M24 12V5M15 13l-3-5M33 13l3-5M7 15 3 12M41 15l4-3" />
    </svg>
  ),
  vision: (
    <svg {...iconProps} aria-hidden="true">
      <circle cx="21" cy="27" r="17" />
      <circle cx="21" cy="27" r="10" />
      <circle cx="21" cy="27" r="3.500" />
      <path d="m21 27 17-17M34 5v9h9M34 14l9-9" />
    </svg>
  ),
};

function CapIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-[34px] w-[34px] text-[#7a0d1c]"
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

export default function IvyAbout() {
  const about: IvybridgeAboutData = site.about;

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-white py-14 sm:py-16 lg:py-[5.5vw]"
    >
      <div className="mx-auto grid max-w-[1600px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-[3.5vw] lg:px-[3vw]">
        {/* Left: two tall photos */}
        <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:gap-[2.2vw]">
          {about.images.map((image, index) => (
          <div
            key={image.id}
            data-reveal="zoom"
            className={`group relative aspect-[3/5] w-full overflow-hidden ${
              index === 0 ? "mt-3 lg:mt-[0.8vw]" : "lg:-mt-[0.8vw]"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 1024px) 45vw, 330px"
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          ))}
        </div>

        {/* Right: content */}
        <div data-reveal="right" data-reveal-delay="150" className="flex flex-col items-start">
          <div className="flex items-center gap-3">
            <CapIcon />
            <span aria-hidden="true" className="ivy-line ivy-line-y h-[16px] w-[2px] bg-[#e0a526]" />
            <span className="text-[15px] font-semibold text-[#7a4a45] sm:text-[18px]">
              {about.eyebrow}
            </span>
          </div>

          <h2 className="mt-4 font-serif text-[clamp(38px,4.6vw,70px)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1e1a1c]">
            {about.titlePrefix}{" "}
            <span className="text-[#8a0f26]">{about.titleAccent}</span>
          </h2>

          <span className="ivy-line mt-3 block h-[4px] w-[78px] rounded-full bg-[#e0a526]" />

          <div className="ivy-stagger mt-7 max-w-[640px] space-y-5 text-[15px] leading-[1.65] text-[#1e1a1c] sm:text-[clamp(16px,1.25vw,19px)]">
            {about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>

          <div className="ivy-stagger mt-8 grid w-full max-w-[640px] gap-4 sm:grid-cols-2 sm:gap-[1.6vw]">
            {about.highlights.map((h) => (
              <div
                key={h.id}
                className="group flex items-center gap-5 border border-[#a8283a] bg-[#fdf1ee] px-6 py-5 transition duration-300 hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(122,13,28,0.14)] sm:px-7 sm:py-6"
              >
                <span className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  {highlightIcons[h.icon as AboutHighlightIcon]}
                </span>
                <span aria-hidden="true" className="h-[42px] w-[3px] shrink-0 bg-[#e0a526]" />
                <p className="text-[22px] font-bold leading-[1.2] text-[#7a0d1c] sm:text-[18px]">
                  {h.titleLines[0]}
                  <br />
                  {h.titleLines[1]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
