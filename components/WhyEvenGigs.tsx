import type { ReactNode } from "react";
import { BrandMark } from "./BrandMark";
import ScrollReveal from "./ScrollReveal";

interface FeatureItem {
  title: string;
  description: string;
  icon: ReactNode;
}

const FEATURES: FeatureItem[] = [
  {
    title: "Every employer is checked.",
    description:
      "Our team verifies each employer before a job goes live. If it is on Even Gigs, someone has looked into it first.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12L11 14L15 10"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "No surprises.",
    description:
      "Every listing shows the pay, the hours and the distance from your home before you apply. You decide with the full picture.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="6"
          width="18"
          height="13"
          rx="2.5"
          stroke="#F5B800"
          strokeWidth="2"
        />
        <path
          d="M3 10H21"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="16.5" cy="14.5" r="1.25" fill="#F5B800" />
      </svg>
    ),
  },
  {
    title: "Work close to home.",
    description:
      "Search by distance, so the job fits your day and your family, not the other way around.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 21C16 17 19 13.4 19 9.5C19 5.9 15.9 3 12 3C8.1 3 5 5.9 5 9.5C5 13.4 8 17 12 21Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.5" stroke="#F5B800" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Speak, do not type.",
    description:
      "Use the app in Hindi or English, and search for jobs by speaking.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="9"
          y="3"
          width="6"
          height="11"
          rx="3"
          stroke="#F5B800"
          strokeWidth="2"
        />
        <path
          d="M5 11C5 14.866 8.13401 18 12 18C15.866 18 19 14.866 19 11"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 18V21M9 21H15"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Learn while you earn.",
    description:
      "Paid apprenticeships take you from first day to certificate, so your experience counts when you apply for the next job.",
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 4L3 8.5L12 13L21 8.5L12 4Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 11V16C7 17.6569 9.23858 19 12 19C14.7614 19 17 17.6569 17 16V11"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 8.5V14.5"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function WhyEvenGigs() {
  return (
    <section id="why-even-gigs" className="w-full bg-white py-9 sm:pt-10 sm:pb-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <ScrollReveal className="flex flex-col items-center text-center">
          <BrandMark className="mb-2.5 sm:mb-3.5 h-7 w-7" />
          <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[28px] sm:text-[42px] leading-tight text-[#1D1A55]">
            Why Even Gigs
          </h2>
        </ScrollReveal>

        <div className="mt-6 sm:mt-10 flex flex-wrap justify-center gap-3.5 sm:gap-5">
          {FEATURES.map((feature, index) => (
            <ScrollReveal
              key={feature.title}
              delayMs={index * 110}
              className="flex w-full md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.85rem)]"
            >
              <article className="flex w-full items-start gap-3.5 sm:gap-4 rounded-2xl border border-[#2F2A85]/12 bg-[#FDFCFE] sm:bg-white p-4 sm:p-5 shadow-[0_8px_24px_-10px_rgba(47,42,133,0.14)]">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2F2A85]">
                  {feature.icon}
                </div>

                <div className="min-w-0 text-left">
                  <h3 className="font-inter text-[15.5px] sm:text-base font-semibold text-[#1D1A55]">
                    {feature.title}
                  </h3>
                  <p className="mt-1 font-inter text-[13.5px] sm:text-sm leading-relaxed text-[#5A5690]">
                    {feature.description}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
