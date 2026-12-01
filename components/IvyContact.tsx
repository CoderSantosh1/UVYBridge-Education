
"use client";

import { FormEvent, useState } from "react";
import { site } from "@/data";
import type { IvybridgeContactData } from "@/data";

export default function IvyContact() {
  const [submitted, setSubmitted] = useState(false);
  const contact: IvybridgeContactData = site.contact;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const subject = encodeURIComponent(
      `${contact.form.emailSubjectPrefix} - ${String(
        form.get("program") || contact.form.programFallback
      )}`
    );

    const body = encodeURIComponent(
      [
        `Name: ${String(form.get("name") || "")}`,
        `Phone: ${String(form.get("phone") || "")}`,
        `Email: ${String(form.get("email") || "")}`,
        `Program: ${String(form.get("program") || "")}`,
        "",
        `Message: ${String(form.get("message") || "")}`,
      ].join("\n")
    );

    window.location.href = `${contact.emailHref}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-[#7a0d1c] py-6 sm:py-8 lg:min-h-[calc(100svh-80px)] lg:py-5"
    >
      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="ivy-float absolute -left-24 top-10 h-60 w-72 rounded-full border-[50px] border-white/[0.035]"
      />

      <div
        aria-hidden="true"
        className="ivy-float-slow absolute -bottom-32 right-[-4%] h-96 w-96 rounded-full border-[60px] border-[#e0a526]/10"
      />

      <div className="mx-auto grid max-w-[1600px] items-center gap-7 px-4 sm:px-8 lg:min-h-[calc(100svh-120px)] lg:grid-cols-[0.85fr_1.1fr] lg:gap-[30px] lg:px-[3vw]">

        {/* LEFT CONTENT */}
        <div data-reveal="left" className="ivy-stagger text-white">
          <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-[#f2c85a] sm:text-[16px]">
            {contact.eyebrow}
          </p>

          <h2 className="mt-3 max-w-[560px] font-serif text-[32px] font-semibold leading-[1.08] sm:text-[44px] lg:text-[48px]">
            {contact.titlePrefix} {contact.titleAccent}
          </h2>

          <p className="mt-4 max-w-[520px] text-[14px] leading-[1.7] text-white/80 sm:text-[17px]">
            {contact.description}
          </p>

          {/* Contact Information */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">

            {/* Phone */}
            <a
              href={contact.phoneHref}
              className="group flex min-w-0 items-center gap-3 rounded-[12px] border border-white/20 bg-white/[0.07] p-3 transition duration-300 hover:-translate-y-1 hover:border-[#f2c85a] hover:bg-white/[0.12]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e0a526] text-[#7a0d1c] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="currentColor"
                >
                  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.3.2 2.5.6 3.6a1 1 0 0 1-.25 1L6.6 10.8Z" />
                </svg>
              </span>

              <span className="min-w-0">
                <small className="block text-[12px] text-white/60">
                  {contact.phoneLabel}
                </small>
                <strong className="text-[14px] font-semibold">
                  {contact.phone}
                </strong>
              </span>
            </a>

            {/* Email */}
            <a
              href={contact.emailHref}
              className="group flex min-w-0 items-center gap-3 rounded-[12px] border border-white/20 bg-white/[0.07] p-3 transition duration-300 hover:-translate-y-1 hover:border-[#f2c85a] hover:bg-white/[0.12]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e0a526] text-[#7a0d1c] transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 7 9-7" />
                </svg>
              </span>

              <span className="min-w-0">
                <small className="block text-[12px] text-white/60">
                  {contact.emailLabel}
                </small>
                <strong className="block break-all text-[13px] font-semibold">
                  {contact.email}
                </strong>
              </span>
            </a>
          </div>
        </div>

        {/* RIGHT FORM CARD */}
        <div
          data-reveal="right"
          data-reveal-delay="150"
          className="w-full rounded-[18px] bg-white p-4 shadow-[0_24px_70px_rgba(35,0,6,0.28)] sm:p-6 lg:p-6"
        >
          {submitted ? (
            <div
              data-reveal="scale"
              className="flex min-h-[300px] flex-col items-center justify-center text-center"
              role="status"
            >
              <span className="grid h-16 w-16 place-items-center rounded-full bg-[#eef7ee] text-[#397643]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-8 w-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                >
                  <path
                    d="m5 12 4 4L19 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <h3 className="mt-5 font-serif text-3xl font-bold text-[#7a0d1c]">
                {contact.form.successTitle}
              </h3>

              <p className="mt-2 max-w-sm text-[#575157]">
                {contact.form.successMessage}
              </p>

              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full border border-[#7a0d1c] px-6 py-3 text-sm font-bold text-[#7a0d1c] transition hover:bg-[#7a0d1c] hover:text-white"
              >
                {contact.form.sendAnotherLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              {/* Form Heading */}
              <div className="mb-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#a04a57]">
                  {contact.form.eyebrow}
                </p>

                <h3 className="mt-1 font-serif text-[27px] font-bold leading-tight text-[#21191b] sm:text-[30px]">
                  {contact.form.title}
                </h3>
              </div>

              {/* Form Fields */}
              <div className="ivy-stagger grid gap-3 sm:grid-cols-2">

                {contact.form.fields.map((field, index) => (
                  <label
                    key={field.id}
                    className={index === 2 ? "sm:col-span-2" : ""}
                  >
                    <span className="mb-1.5 block text-[13px] font-bold text-[#30282a]">
                      {field.label}
                    </span>

                    <input
                      name={field.name}
                      type={field.type}
                      required
                      placeholder={field.placeholder}
                      className="h-[44px] w-full rounded-[8px] border border-[#d9cfd1] px-3 text-[14px] outline-none transition placeholder:text-[#aaa2a3] focus:border-[#7a0d1c] focus:ring-2 focus:ring-[#7a0d1c]/10"
                    />
                  </label>
                ))}

                {/* Program */}
                <label className="sm:col-span-2">
                  <span className="mb-1.5 block text-[13px] font-bold text-[#30282a]">
                    {contact.form.programLabel}
                  </span>

                  <select
                    name="program"
                    required
                    defaultValue=""
                    className="h-[44px] w-full rounded-[8px] border border-[#d9cfd1] bg-white px-3 text-[14px] outline-none transition focus:border-[#7a0d1c] focus:ring-2 focus:ring-[#7a0d1c]/10"
                  >
                    <option value="" disabled>
                      {contact.form.programPlaceholder}
                    </option>

                    {contact.form.programOptions.map((program) => (
                      <option key={program}>{program}</option>
                    ))}
                  </select>
                </label>

                {/* Message */}
                <label className="sm:col-span-2">
                  <span className="mb-1.5 block text-[13px] font-bold text-[#30282a]">
                    {contact.form.messageLabel}
                  </span>

                  <textarea
                    name="message"
                    rows={2}
                    placeholder={contact.form.messagePlaceholder}
                    className="h-[65px] w-full resize-none rounded-[8px] border border-[#d9cfd1] px-3 py-2 text-[14px] outline-none transition placeholder:text-[#aaa2a3] focus:border-[#7a0d1c] focus:ring-2 focus:ring-[#7a0d1c]/10"
                  />
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-[#7a0d1c] px-6 py-3 text-[15px] font-bold text-white shadow-[5px_5px_0_#e0a526] transition hover:-translate-y-0.5 hover:bg-[#610915]"
              >
                {contact.form.submitLabel}

                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M4 12h16m-6-6 6 6-6 6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
