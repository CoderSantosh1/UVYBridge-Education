import Image from "next/image";
import Link from "next/link";
import { site } from "@/data";
import type { IvybridgeHeroData } from "@/data";

const iconCls = "h-[38px] w-[38px] shrink-0 text-[#f2b632]";

function CapIcon({ className = iconCls }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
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

function RibbonIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className={iconCls}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.400"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="24" cy="18" r="13" />
      <path d="m18 18 4.500 4.500L30 14" />
      <path d="m15 29-5 15 8-4 4 6 3-11M33 29l5 15-8-4-4 6-3-11" />
    </svg>
  );
}

export default function IvyHero() {
  const hero: IvybridgeHeroData = site.hero;

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[620px] overflow-hidden bg-[#1a1210] text-white lg:min-h-[700px]"
    >
      {/* Background photo (graduates in front of the campus) */}
      <Image
        src={hero.image}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="ivy-hero-image -z-20 object-cover object-[65%_center]"
      />

      {/* Readability overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/65 via-black/20 to-transparent lg:from-black/55 lg:via-black/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-transparent lg:hidden" />

      <div className="mx-auto grid w-full max-w-[1600px] items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-6 lg:px-[4.5vw] lg:py-0">
        {/* Left: text */}
        <div className="ivy-hero-title flex flex-col items-start lg:pt-[200px]">
          <div className="flex items-center gap-3">
            <CapIcon className="h-[28px] w-[28px] shrink-0 text-[#f2b632]" />
            <span className="text-[15px] font-medium sm:text-[17px]">
              {hero.eyebrow}
            </span>
            <span className="ivy-line hidden h-px w-[80px] bg-[#f2b632] sm:block" />
          </div>

          <h1 className="mt-6 font-serif lg:text-[48px] text-[36px] font-semibold leading-[1.1] tracking-[-0.01em] text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.35)]">
            {hero.titleBefore}
            <span className="ivy-hero-accent block text-[#f5c777]">{hero.titleAccent}</span>
          </h1>
        </div>

        {/* Right: program links */}
        <div data-reveal="right" data-reveal-delay="350" className="flex pt-[20px] lg:h-full lg:items-end lg:justify-end">
          <div className="ivy-stagger w-full max-w-[420px] mb-[35px] border-l border-white/60 pl-6 sm:pl-8 lg:mr-[-0.5vw]">
            {hero.programs.map((p, i) => (
              <div key={p.id}>
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="block h-px w-full bg-gradient-to-r from-[#f2b632] via-white/70 to-white/70"
                  />
                )}
                <Link
                  href={p.href}
                  className={`group flex items-center gap-5 ${
                    i === 0 ? "pb-6 pt-2" : "pt-6"
                  }`}
                >
                  <span className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110">
                    {p.icon === "cap" ? <CapIcon /> : <RibbonIcon />}
                  </span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    <span className="block text-[22px] font-semibold leading-tight transition-colors group-hover:text-[#f5c777] sm:text-[25px]">
                      {p.title}
                    </span>
                    <span className="mt-1 block text-[14px] text-white/95 sm:text-[16px]">
                      {p.description}
                    </span>
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
