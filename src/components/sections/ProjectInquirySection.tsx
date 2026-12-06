"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

const PROJECT_TYPES = [
  "Residential House",
  "Commercial / Market Building",
  "Interior & Woodwork",
  "Renovation / Consultation",
] as const;

const STUDIO_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_STUDIO_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
const STUDIO_PHONE_NUMBER =
  process.env.NEXT_PUBLIC_STUDIO_PHONE_NUMBER?.replace(/\D/g, "") ||
  STUDIO_WHATSAPP_NUMBER;
const STUDIO_EMAIL = process.env.NEXT_PUBLIC_STUDIO_EMAIL ?? "";
const LOCATION = "Janakpurdham, Nepal";

const FIELD_CLASS_NAME =
  "mt-2 w-full rounded-none border-x-0 border-t-0 border-b border-[#16181A]/25 bg-transparent px-0 py-3 text-sm text-[#16181A] outline-none transition-colors placeholder:text-[#16181A]/45 focus:border-[#A65D3B]";
const LABEL_CLASS_NAME =
  "block text-xs font-medium uppercase tracking-[0.1em] text-[#16181A]/75";

type ContactIconName = "location" | "phone" | "whatsapp" | "email";

function ContactIcon({ name }: { name: ContactIconName }) {
  const paths: Record<ContactIconName, ReactNode> = {
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.8 2.1Z" />
    ),
    whatsapp: (
      <>
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z" />
        <path d="M8.5 8.5c.3 2.3 2.7 4.7 5 5l1-1 2 1-.5 2c-4 .7-9-4.3-8.3-8.3l2-.5 1 2-1.2.8Z" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

function createWhatsAppUrl(formData: FormData) {
  const message = [
    "New project requirement for Samir Architecture",
    `Name: ${formData.get("fullName")}`,
    `Phone / WhatsApp: ${formData.get("phone")}`,
    `Project location: ${formData.get("projectLocation") || "Not specified"}`,
    `Project type: ${formData.get("projectType")}`,
    `Plot size / brief: ${formData.get("projectBrief") || "Not specified"}`,
  ].join("\n");
  const recipient = STUDIO_WHATSAPP_NUMBER
    ? `https://wa.me/${STUDIO_WHATSAPP_NUMBER}`
    : "https://wa.me/";

  return `${recipient}?text=${encodeURIComponent(message)}`;
}

export default function ProjectInquirySection() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsAppUrl, setWhatsAppUrl] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setWhatsAppUrl(createWhatsAppUrl(new FormData(event.currentTarget)));
    setSubmitted(true);
  };

  const studioWhatsAppUrl = STUDIO_WHATSAPP_NUMBER
    ? `https://wa.me/${STUDIO_WHATSAPP_NUMBER}`
    : "";
  const callUrl = STUDIO_PHONE_NUMBER
    ? `tel:+${STUDIO_PHONE_NUMBER}`
    : "";

  return (
    <section
      id="project-inquiry"
      className="bg-[#F7F5F0] px-6 py-24 text-[#16181A] sm:px-10 sm:py-32 lg:px-16"
      aria-labelledby="project-inquiry-title"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A65D3B]">
            Start a Project
          </p>
          <h2
            id="project-inquiry-title"
            className="mt-5 max-w-md text-3xl font-medium leading-tight tracking-[-0.035em] sm:text-4xl"
          >
            Let&apos;s discuss the site.
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-6 text-[#16181A]/70">
            Share a few details about the land and the work you have in mind.
          </p>

          <div className="mt-10 space-y-5 border-t border-[#16181A]/15 pt-6 text-sm">
            <p className="flex items-start gap-3 text-[#16181A]/75">
              <span className="mt-0.5 text-[#A65D3B]">
                <ContactIcon name="location" />
              </span>
              <span>{LOCATION}</span>
            </p>

            {studioWhatsAppUrl && (
              <a
                href={studioWhatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="flex w-fit items-center gap-3 text-[#16181A]/75 transition-colors hover:text-[#A65D3B]"
              >
                <span className="text-[#A65D3B]">
                  <ContactIcon name="whatsapp" />
                </span>
                WhatsApp
              </a>
            )}

            {callUrl && (
              <a
                href={callUrl}
                className="flex w-fit items-center gap-3 text-[#16181A]/75 transition-colors hover:text-[#A65D3B]"
              >
                <span className="text-[#A65D3B]">
                  <ContactIcon name="phone" />
                </span>
                Call the studio
              </a>
            )}

            {STUDIO_EMAIL && (
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="flex w-fit items-center gap-3 text-[#16181A]/75 transition-colors hover:text-[#A65D3B]"
              >
                <span className="text-[#A65D3B]">
                  <ContactIcon name="email" />
                </span>
                {STUDIO_EMAIL}
              </a>
            )}
          </div>
        </div>

        <div>
          <form
            className={`${submitted ? "hidden" : "grid"} gap-x-5 gap-y-6 sm:grid-cols-2`}
            onSubmit={handleSubmit}
          >
            <label className={LABEL_CLASS_NAME}>
              Full Name
              <input
                className={FIELD_CLASS_NAME}
                type="text"
                name="fullName"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </label>

            <label className={LABEL_CLASS_NAME}>
              Phone / WhatsApp Number
              <input
                className={FIELD_CLASS_NAME}
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="Your contact number"
                required
              />
            </label>

            <label className={`${LABEL_CLASS_NAME} sm:col-span-2`}>
              Project Location
              <input
                className={FIELD_CLASS_NAME}
                type="text"
                name="projectLocation"
                placeholder="Janakpur, Tarai, Kathmandu..."
              />
            </label>

            <label className={`${LABEL_CLASS_NAME} sm:col-span-2`}>
              Project Type
              <select
                className={`${FIELD_CLASS_NAME} appearance-none`}
                name="projectType"
                defaultValue=""
                required
              >
                <option value="" disabled>
                  Select a project type
                </option>
                {PROJECT_TYPES.map((projectType) => (
                  <option
                    key={projectType}
                    value={projectType}
                    className="bg-[#F7F5F0]"
                  >
                    {projectType}
                  </option>
                ))}
              </select>
            </label>

            <label className={`${LABEL_CLASS_NAME} sm:col-span-2`}>
              Approximate Plot Size / Brief Requirement
              <textarea
                className={`${FIELD_CLASS_NAME} min-h-32 resize-y`}
                name="projectBrief"
                rows={4}
                placeholder="Plot dimensions, requirements, or a few thoughts about your project."
              />
            </label>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="inline-flex items-center gap-3 bg-[#16181A] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F7F5F0] transition-colors hover:bg-[#292B2D]"
              >
                Send Requirement
                <span aria-hidden="true" className="text-[#B5895A]">
                  →
                </span>
              </button>
            </div>
          </form>

          {submitted && (
            <div
              className="border-y border-[#16181A]/15 py-8"
              role="status"
              aria-live="polite"
            >
              <p className="text-xl font-medium tracking-[-0.02em]">
                Thank you. Your requirement is ready to send to Samir
                Architecture.
              </p>
              <p className="mt-3 max-w-lg text-sm leading-6 text-[#16181A]/70">
                Your details are not stored on this site. Open WhatsApp with
                your requirement prefilled to complete your inquiry.
              </p>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-3 border border-[#16181A]/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#16181A] transition-colors hover:border-[#A65D3B] hover:text-[#A65D3B]"
              >
                <ContactIcon name="whatsapp" />
                Continue in WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="ml-5 text-xs text-[#16181A]/65 underline underline-offset-4 transition-colors hover:text-[#16181A]"
              >
                Edit requirement
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
