import Link from "next/link";
import { site } from "@/data";
import type { IvybridgeAcademicsData } from "@/data";
import type { AcademicIcon } from "@/types/ivybridge";

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.200,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function CapIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...strokeProps} aria-hidden="true">
      <path d="M24 8 3 18l21 10 21-10L24 8Z" />
      <path d="M11 23v10c0 3 6 6 13 6s13-3 13-6V23" />
      <path d="M45 18v12" />
    </svg>
  );
}

function BooksIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...strokeProps} aria-hidden="true">
      <path d="m24 6 20 7-20 7L4 13l20-7Z" />
      <path d="m4 21 20 7 20-7M4 29l20 7 20-7" />
      <path d="M4 13v24l20 7 20-7V13" />
    </svg>
  );
}

/** Open book surrounded by a laurel wreath */
function LaurelBookIcon({ className }: { className: string }) {
  const leaves = [0, 1, 2, 3, 4];
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g fill="currentColor">
        {leaves.map((i) => (
          <g key={i}>
            <ellipse
              cx={10 + i * 1.800}
              cy={46 - i * 8}
              rx="3"
              ry="6.500"
              transform={`rotate(${-28 + i * 14} ${10 + i * 1.800} ${46 - i * 8})`}
            />
            <ellipse
              cx={54 - i * 1.800}
              cy={46 - i * 8}
              rx="3"
              ry="6.500"
              transform={`rotate(${28 - i * 14} ${54 - i * 1.800} ${46 - i * 8})`}
            />
          </g>
        ))}
      </g>
      <g {...strokeProps} strokeWidth="2.600" className="text-white">
        <path d="M32 24c-4-3-9-3-13-1v18c4-2 9-2 13 1 4-3 9-3 13-1V23c-4-2-9-2-13 1Z" />
        <path d="M32 24v18" />
      </g>
    </svg>
  );
}

function ArrowRight({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M4 12h16m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProgramIcon({ name }: { name: AcademicIcon }) {
  if (name === "cap") return <CapIcon className="h-[40px] w-[40px]" />;
  if (name === "laurelBook") {
    return <LaurelBookIcon className="h-12 w-12 text-[#f2b632] sm:h-[72px] sm:w-[72px]" />;
  }
  return <BooksIcon className="h-[42px] w-[42px]" />;
}

export default function IvyAcademics() {
  const academics: IvybridgeAcademicsData = site.academics;

  return (
    <section
      id="academics"
      className="relative isolate overflow-hidden bg-white py-12 sm:py-14 lg:py-[3.5vw]"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-[3vw]">
        {/* Heading */}
        <div data-reveal="scale" className="flex flex-col items-center text-center">
          <div className="flex items-center gap-4">
            <span className="ivy-line ivy-line-center hidden h-px w-[56px] bg-[#f0d28a] sm:block lg:w-[80px]" />
            <span className="flex items-center gap-3 text-[16px] font-medium text-[#7a0d1c] sm:text-[20px]">
              <CapIcon className="h-[36px] w-[36px]" />
              {academics.eyebrow}
            </span>
            <span className="ivy-line ivy-line-center hidden h-px w-[56px] bg-[#f0d28a] sm:block lg:w-[80px]" />
          </div>

          <h2 className="mt-2 font-serif lg:text-[48px] text-[30px] font-semibold leading-[1.1] tracking-[-0.01em] text-[#1e1a1c]">
            {academics.titlePrefix}{" "}
            <span className="text-[#8a0f26]">{academics.titleAccent}</span>
          </h2>

          <p className="mt-3 max-w-[900px] text-[14px] leading-[1.6] text-[#3a3538] sm:text-[18px]">
            {academics.description}
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-[2.3vw]">
          {academics.columns.map((col) => {
            const f = col.featured;
            return (
              <article
                key={col.id}
                data-reveal="up"
                className={`group relative flex flex-col transition-shadow duration-300 hover:shadow-[0_22px_44px_rgba(90,10,25,0.2)] px-5 pb-8 pt-[1.6vw] shadow-[0_14px_34px_rgba(90,10,25,0.12)] sm:px-6 lg:px-[1.6vw] ${
                  f
                    ? "bg-[#7a0d1c] text-white lg:-my-1"
                    : "border border-[#a8283a] bg-[#fdfbfb] text-[#1e1a1c]"
                }`}
              >
                {/* Header */}
                <div className="flex min-w-0 items-center gap-3 sm:gap-5">
                  {f ? (
                    <span className="grid h-14 w-14 shrink-0 place-items-center transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <ProgramIcon name={col.icon as AcademicIcon} />
                    </span>
                  ) : (
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-[14px] bg-[#fdeceb] text-[#7a0d1c] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 sm:h-20 sm:w-20">
                      <ProgramIcon name={col.icon as AcademicIcon} />
                    </span>
                  )}
                  <span aria-hidden="true" className="ivy-line ivy-line-y h-12 w-[3px] shrink-0 bg-[#e0a526] sm:h-16" />
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-serif text-[clamp(20px,2.3vw,34px)] font-bold leading-[1.1] sm:text-[clamp(24px,2.3vw,34px)] ${
                        f ? "text-white" : "text-[#7a0d1c]"
                      }`}
                    >
                      {col.title}
                    </h3>
                    <p
                      className={`mt-1.5 text-[13px] leading-[1.4] sm:text-[16px] ${
                        f ? "text-white" : "text-[#4a4448]"
                      }`}
                    >
                      {col.description}
                    </p>
                  </div>
                </div>

                {/* Programs */}
                <ul className="ivy-stagger mt-7 space-y-3.5">
                  {col.programs.map((program, i) => (
                    <li key={`${program}-${i}`}>
                      <Link
                        href="#contact"
                        className={`group flex items-center justify-between px-5 py-3 text-[15px] transition sm:text-[18px] ${
                          f
                            ? "border border-white/80 text-white hover:bg-white/10"
                            : "border border-[#e6dfe0] bg-[#f4f2f2] text-[#1e1a1c] shadow-[0_1px_2px_rgba(0,0,0,0.06)] hover:border-[#a8283a] hover:bg-white"
                        }`}
                      >
                        {program}
                        <ArrowRight
                          className={`h-5 w-5 transition-transform group-hover:translate-x-1 ${
                            f ? "text-white" : "text-[#8a0f26]"
                          }`}
                        />
                      </Link>
                    </li>
                  ))}
                </ul>

                {/* Bottom tab */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-1/2 h-[6px] w-[34%] -translate-x-1/2 rounded-t-[4px] transition-all duration-300 group-hover:w-[50%] ${
                    f ? "bg-[#f2b632]" : "bg-[#7a0d1c]"
                  }`}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
