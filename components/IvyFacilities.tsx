import type { ReactNode } from "react";
import { site } from "@/data";
import type { IvybridgeFacilitiesData } from "@/data";
import type { FacilityIcon } from "@/types/ivybridge";

const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.400,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-[44px] w-[44px]",
  "aria-hidden": true,
};

const facilityIcons: Record<FacilityIcon, ReactNode> = {
  library: (
      <svg {...iconProps}>
        <path d="M4 10h14c3 0 6 2 6 5v24c0-3-3-5-6-5H4V10Z" />
        <path d="M44 10H30c-3 0-6 2-6 5v24c0-3 3-5 6-5h14V10Z" />
        <path d="M9 15h9M9 21h9M30 15h9M30 21h9" />
      </svg>
  ),
  labs: (
      <svg {...iconProps}>
        <path d="M18 5h12M20 5v12L7 38c-1.500 3 .3 5 3 5h28c2.700 0 4.500-2 3-5L28 17V5" />
        <path d="M13 31h22" />
      </svg>
  ),
  classroom: (
      <svg {...iconProps}>
        <rect x="8" y="9" width="32" height="24" rx="2.500" />
        <path d="M3 39h42" />
        <path d="M3 39c0-3 2-6 5-6h32c3 0 5 3 5 6" />
      </svg>
  ),
  hostel: (
      <svg {...iconProps}>
        <path d="M5 8v32M43 25v15M5 33h38V25a4 4 0 0 0-4-4H5" />
        <rect x="9" y="21" width="12" height="7" rx="3" />
        <path d="M5 40v-7M43 40v-7M21 21h18a4 4 0 0 1 4 4" />
      </svg>
  ),
  sports: (
      <svg {...iconProps}>
        <circle cx="31" cy="8" r="4" />
        <path d="m25 15-9 6 3 7 8-5 6 6 4 11M26 24l-5 8-11 4M14 21l-6-3M36 21l6-4" />
      </svg>
  ),
  health: (
      <svg {...iconProps}>
        <circle cx="24" cy="24" r="19" />
        <path d="M24 14v20M14 24h20" strokeWidth="3.200" />
      </svg>
  ),
  cafeteria: (
      <svg {...iconProps}>
        <path d="M6 22h28v8a12 12 0 0 1-12 12h-4A12 12 0 0 1 6 30v-8Z" />
        <path d="M34 25h3a5 5 0 0 1 0 10h-4M4 44h34" />
        <path d="M14 7c-2 2 2 4 0 7M22 7c-2 2 2 4 0 7" />
      </svg>
  ),
  club: (
      <svg {...iconProps}>
        <circle cx="24" cy="14" r="6" />
        <path d="M13 38c0-7 5-11 11-11s11 4 11 11v2H13v-2Z" />
        <circle cx="9" cy="21" r="4.500" />
        <path d="M2 38c0-5 3-8 7-8M46 38c0-5-3-8-7-8" />
        <circle cx="39" cy="21" r="4.500" />
      </svg>
  ),
};

function CapIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="h-[36px] w-[36px]"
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

export default function IvyFacilities() {
  const facilities: IvybridgeFacilitiesData = site.facilities;

  return (
    <section
      id="facilities"
      className="relative isolate overflow-hidden bg-white py-12 sm:py-14 lg:py-[3.5vw]"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-[2.5vw]">
        {/* Heading */}
        <div data-reveal="scale" className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <span className="ivy-line ivy-line-center hidden h-px w-[56px] bg-[#f0d28a] sm:block lg:w-[80px]" />
            <span className="flex items-center gap-3 text-[16px] font-medium text-[#7a0d1c] sm:text-[22px]">
              <span className="text-[#7a0d1c]">
                <CapIcon />
              </span>
              {facilities.eyebrow}
            </span>
            <span className="ivy-line ivy-line-center hidden h-px w-[56px] bg-[#f0d28a] sm:block lg:w-[80px]" />
          </div>

          <h2 className="mt-2 font-serif text-[clamp(32px,4.4vw,66px)] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1e1a1c]">
            {facilities.titlePrefix}{" "}
            <span className="text-[#7a0d1c]">{facilities.titleAccent}</span>
          </h2>

          <p className="mt-3 max-w-[1000px] text-[14px] leading-[1.6] text-[#3a3d4a] sm:text-[18px]">
            {facilities.description}
          </p>
        </div>

        {/* Cards */}
        <div className="mt-9 grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-[1.2vw]">
          {facilities.items.map((f) => (
            <article
              key={f.id}
              data-reveal="up"
              className="group flex h-full items-center gap-3 rounded-[14px] border border-[#c27a88] bg-white px-3 py-4 shadow-[0_2px_8px_rgba(122,13,28,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#7a0d1c] hover:shadow-[0_12px_26px_rgba(122,13,28,0.14)] sm:gap-4 sm:px-5 sm:py-6 xl:gap-[0.8vw] xl:px-[1.1vw] xl:py-[1.4vw]"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[12px] bg-[#fdece8] text-[#7a0d1c] transition duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-[#7a0d1c] group-hover:text-white sm:h-[72px] sm:w-[72px] xl:h-[68px] xl:w-[68px]">
                {facilityIcons[f.icon as FacilityIcon]}
              </span>
              <span aria-hidden="true" className="ivy-line ivy-line-y h-[72px] w-[3px] shrink-0 bg-[#e0a526] sm:h-[96px]" />
              <div className="min-w-0 flex-1">
                <h3 className="whitespace-nowrap font-serif text-[18px] font-bold leading-[1.15] text-[#7a0d1c] sm:text-[18px]">
                  {f.title}
                </h3>
                {/* Always reserves exactly 3 lines so every card has the same height */}
                <p className="mt-1.5 min-h-[4.5em] text-[13px] leading-[1.5] text-[#2c2a2d] sm:text-[clamp(13px,1.05vw,17px)]">
                  {f.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
