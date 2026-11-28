"use client";

import Image from "next/image";
import { useState } from "react";
import { site } from "@/data";
import type { IvybridgeFaqsData } from "@/data";

function SpeechQuestionIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-[42px] w-[42px] text-[#7a0d1c]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.400"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M24 5C13 5 5 12.500 5 21.500c0 5 2.500 9.500 6.500 12.500L9 43l10-5c1.600.3 3.200.5 5 .5 11 0 19-7.500 19-17S35 5 24 5Z" />
      <path d="M19 18.500a5 5 0 1 1 7 4.600c-1.300.7-2 1.700-2 3" />
      <path d="M24 31h.01" strokeWidth="3.200" />
    </svg>
  );
}

function Chevron({ up, className }: { up?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d={up ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"}
        stroke="currentColor"
        strokeWidth="2.400"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Faint graduation cap + open book watermark */
function Watermark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 100"
      className="ivy-float pointer-events-none absolute -right-2 top-0 hidden h-[100px] w-[120px] text-[#f1ddd9] sm:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    >
      <path d="M62 8 30 22l32 14 32-14L62 8Z" />
      <path d="M40 28v12c0 5 10 9 22 9s22-4 22-9V28" />
      <path d="M94 22v18" />
      <path d="M4 50h38c8 0 14 4 14 10v34c0-6-6-10-14-10H4V50Z" />
      <path d="M4 50v34" />
    </svg>
  );
}

export default function IvyFAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs: IvybridgeFaqsData = site.faqs;

  return (
    <section
      id="faqs"
      className="relative isolate overflow-hidden bg-white py-12 sm:py-14 lg:py-[3vw]"
    >
      <div className="mx-auto grid max-w-[1600px] items-start gap-10 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.35fr] lg:gap-[3.5vw] lg:px-[2.5vw]">
        {/* Left */}
        <div data-reveal="left" className="flex flex-col items-start">
          <div className="flex items-center gap-4 lg:pl-[1vw]">
            <span className="ivy-line hidden h-px w-[52px] bg-[#e0a526] sm:block" />
            <span className="flex items-center gap-3 text-[18px] font-semibold text-[#7a0d1c] sm:text-[22px]">
              <SpeechQuestionIcon />
              {faqs.eyebrow}
            </span>
            <span className="hidden h-px w-[52px] bg-[#e0a526] sm:block" />
          </div>

          <h2 className="mt-3 font-serif lg:text-[48px] text-[36px] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1e1a1c] lg:pl-[1vw]">
            {faqs.titlePrefix}
            <span className="block">
              {faqs.titleMiddle} <span className="text-[#8a0f26]">{faqs.titleAccent}</span>
            </span>
          </h2>

          <p className="mt-4 max-w-[430px] text-[15px] leading-[1.6] text-[#3a3d4a] sm:text-[18px] lg:pl-[1vw]">
            {faqs.description}
          </p>

          <div className="relative mt-6 w-full max-w-[520px] lg:mt-5">
            <Watermark />
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[8px] sm:w-[88%]">
              <Image
                src={faqs.image}
                alt={faqs.imageAlt}
                fill
                sizes="(max-width: 1024px) 90vw, 480px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Right: accordion */}
        <div data-reveal="right" data-reveal-delay="150" className="ivy-stagger flex flex-col gap-4 lg:pt-[0.4vw]">
          {faqs.items.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-[8px] transition-shadow duration-300 ${
                  isOpen
                    ? "bg-[#f1f1f2] shadow-[0_4px_14px_rgba(0,0,0,0.08)]"
                    : "border border-[#b5485a] bg-white"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`ivy-faq-${i}`}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className={`flex w-full items-center justify-between gap-4 px-5 text-left transition-colors sm:px-7 ${
                    isOpen
                      ? "rounded-[8px] bg-[#8a0f26] py-4 text-white sm:py-[18px]"
                      : "py-4 text-[#1e1a1c] hover:bg-[#fdf6f6] sm:py-[18px]"
                  }`}
                >
                  <span className="font-serif text-[17px] font-medium leading-[1.3] sm:text-[clamp(18px,1.55vw,24px)]">
                    {faq.question}
                  </span>
                  <Chevron
                    className={`h-6 w-6 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-white" : "text-[#8a0f26]"}`}
                  />
                </button>

                <div
                  id={`ivy-faq-${i}`}
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p key={String(isOpen)} className={`${isOpen ? "ivy-faq-answer " : ""}px-5 py-5 text-[14px] leading-[1.7] text-[#3a3d4a] sm:px-7 sm:text-[clamp(15px,1.15vw,18px)]`}>
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
