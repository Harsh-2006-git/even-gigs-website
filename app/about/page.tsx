import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/BrandMark";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PhoneMockup from "@/components/PhoneMockup";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Even Cargo | EvenGigs",
  description:
    "Since 2016, Even Cargo has trained and placed women across India as delivery partners — and built Even Gigs to bring work close to home.",
};

interface IconCardProps {
  children: ReactNode;
  className?: string;
  variant?: "white" | "gold" | "cream";
}

function FloatingIconCard({
  children,
  className = "",
  variant = "white",
}: IconCardProps) {
  const bgClass =
    variant === "gold"
      ? "bg-[#F5B800] border-[#2F2A85]"
      : variant === "cream"
        ? "bg-[#FAF5EB] border-transparent"
        : "bg-white border-[#2F2A85]";

  return (
    <div
      aria-hidden="true"
      className={`hidden lg:flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl border shadow-[0_14px_30px_rgba(46,41,133,0.14)] absolute z-20 pointer-events-none ${bgClass} ${className}`}
    >
      {children}
    </div>
  );
}

const HIGHLIGHTS = [
  {
    label: "Founded in 2016",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="12" cy="9" r="5.5" stroke="#1D1A55" strokeWidth="2" />
        <path
          d="M9 13.8L8 21L12 18.8L16 21L15 13.8"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Pan India",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 21C16 17 19 13.4 19 9.5C19 5.9 15.9 3 12 3C8.1 3 5 5.9 5 9.5C5 13.4 8 17 12 21Z"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.5" stroke="#1D1A55" strokeWidth="2" />
      </svg>
    ),
  },
  {
    label: "Women-only workforce",
    icon: (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M16 20V18C16 15.7909 14.2091 14 12 14H7C4.79086 14 3 15.7909 3 18V20"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="9.5" cy="7.5" r="3.5" stroke="#1D1A55" strokeWidth="2" />
        <path
          d="M21 20V18C21 16.2 19.8 14.7 18.2 14.2"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M15.5 4.2C17.1 4.7 18.2 6.1 18.2 7.8C18.2 9.5 17.1 10.9 15.5 11.4"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const PROMISES = [
  {
    title: "Training first",
    description:
      "Every woman is trained in road and delivery safety, including sessions with Honda and the Delhi Traffic Police.",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 4.5L3 9L12 13.5L21 9L12 4.5Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 11.5V16C7 17.6569 9.23858 19 12 19C14.7614 19 17 17.6569 17 16V11.5"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 9V14.5"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Safe workplaces",
    description:
      "Health and safety awareness, plus open feedback channels, so every woman can speak up.",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M12 2.5L4.5 5.8V11.5C4.5 16.5 7.7 20.9 12 22.3C16.3 20.9 19.5 16.5 19.5 11.5V5.8L12 2.5Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12.2L11 14.2L15.2 10"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Real earning potential",
    description:
      "Pay grows with the packages delivered, so effort shows up in the paycheque.",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M19 7H5C3.89543 7 3 7.89543 3 9V18C3 19.1046 3.89543 20 5 20H19C20.1046 20 21 19.1046 21 18V9C21 7.89543 20.1046 7 19 7Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 7V5C16 3.89543 15.1046 3 14 3H6C4.89543 3 4 3.89543 4 5V9"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16.5" cy="13.5" r="1.25" fill="#F5B800" />
      </svg>
    ),
  },
  {
    title: "Growth, not just a job",
    description:
      "We work with civil society partners to reach young women and map a career path.",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M21 7L13.5 14.5L9.5 10.5L3 17"
          stroke="#F5B800"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 7H21V12"
          stroke="#F5B800"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const PLATFORMS = [
  { name: "Amazon", gold: false },
  { name: "Flipkart", gold: false },
  { name: "Delhivery", gold: false },
  { name: "and more", gold: true },
];

const IMPACT_STATS = [
  { value: "10,821", label: "Women placed by Even Cargo" },
  { value: "Pan India", label: "Geographic Footprint" },
  {
    value: "89%",
    label: "Average family income growth among deployed women.",
  },
];

const EVEN_GIGS_HIGHLIGHTS = [
  "Verified employers, checked before every job goes live",
  "Clear pay, hours and distance on every listing",
  "Voice search in Hindi and English",
  "Paid apprenticeships that end with a certificate",
];

export default function AboutEvenCargoPage() {
  return (
    <div className="min-h-screen w-full bg-white text-[#1D1A55]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-white py-7 sm:py-10 lg:py-16 max-lg:min-h-[calc(100dvh-121px)] max-lg:flex max-lg:items-center">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 sm:gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            {/* Left content */}
            <div className="flex flex-col items-start text-left gap-3 sm:gap-4 lg:gap-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B800] bg-[#FAF5EB] px-3.5 py-1 sm:px-4 sm:py-1.5 font-inter text-[11px] sm:text-[13px] font-semibold tracking-[0.12em] text-[#2F2A85]">
                <span className="h-2 w-2 rounded-full bg-[#F5B800]" />
                ABOUT EVEN CARGO
              </span>

              <p className="font-tiroDevanagariHindi text-[20px] sm:text-[28px] lg:text-[34px] text-[#5A5690]">
                काम, बराबरी का।
              </p>

              <h1 className="font-dMSerifDisplay font-normal text-[29px] leading-[1.16] sm:text-[42px] lg:text-[52px] xl:text-[58px] text-[#2F2A85]">
                India’s First All-Women Last Mile Logistics Organisation.
              </h1>

              <p className="max-w-xl font-inter text-[13.5px] sm:text-lg leading-[1.48] sm:leading-relaxed text-[#5A5690]">
                <span className="sm:hidden">
                  Since 2016, we have trained women and placed them as delivery
                  partners with leading platforms.
                </span>
                <span className="hidden sm:inline">
                  Since 2016, Even Cargo has put women on the road as delivery
                  partners, in a job that was almost always handed to men. We
                  train them, place them with leading platforms, and back them
                  as they grow.
                </span>
              </p>

              <div className="mt-1 flex w-full flex-nowrap items-center gap-2.5 sm:w-auto sm:gap-3">
                <a
                  href="https://evencargo.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 sm:h-auto flex-1 sm:flex-none items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#2F2A85] px-4 sm:px-7 sm:py-3.5 font-inter text-[13px] sm:text-base font-semibold text-white transition-opacity hover:opacity-95"
                >
                  <span>Visit Even Cargo</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12H19M13 6L19 12L13 18"
                      stroke="#F5B800"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
                <span className="lg:hidden inline-flex h-10 flex-1 sm:flex-none items-center justify-center whitespace-nowrap rounded-full border border-[#2F2A85]/20 bg-[#FAF5EB] px-3.5 sm:px-5 font-inter text-xs sm:text-sm font-semibold text-[#2F2A85]">
                  Since 2016 · New Delhi
                </span>
              </div>
            </div>

            {/* Right illustration stage */}
            <div className="relative mx-auto flex w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[460px] items-center justify-center lg:py-6">
              <div className="relative flex w-full items-center justify-center lg:py-6">
                <div
                  aria-hidden="true"
                  className="hidden lg:block pointer-events-none absolute inset-2 rounded-full border-[1.5px] border-[#2F2A85]/18"
                />

                {/* Top pill (desktop) */}
                <div className="hidden lg:block absolute -top-1 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#2F2A85] px-4 py-2 font-inter text-sm font-semibold text-white shadow-md">
                  Since 2016 · New Delhi
                </div>

                <div className="relative z-10 w-full aspect-[4/3] lg:w-[84%] lg:aspect-square overflow-hidden rounded-[22px] sm:rounded-[32px] lg:rounded-[44px] shadow-[0_14px_32px_-12px_rgba(47,42,133,0.18)] lg:shadow-[0_20px_44px_-16px_rgba(47,42,133,0.2)]">
                  <Image
                    src="/WomenOnScootersIllustration.png"
                    width={580}
                    height={580}
                    priority
                    alt="Three Even Cargo women delivery partners riding scooters"
                    className="h-full w-full object-cover object-center max-lg:scale-[1.06]"
                  />
                </div>

                {/* Top-left heart icon */}
                <FloatingIconCard className="-left-2 top-16">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M19 14C20.49 12.54 22 10.79 22 8.5C22 5.42 19.58 3 16.5 3C14.74 3 13.5 3.5 12 5C10.5 3.5 9.26 3 7.5 3C4.42 3 2 5.42 2 8.5C2 10.8 3.5 12.55 5 14L12 21L19 14Z"
                      stroke="#2F2A85"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </FloatingIconCard>

                {/* Top-right gold map pin */}
                <FloatingIconCard variant="gold" className="-right-2 top-6">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 21C16 17 19 13.4 19 9.5C19 5.9 15.9 3 12 3C8.1 3 5 5.9 5 9.5C5 13.4 8 17 12 21Z"
                      stroke="#2F2A85"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="9.5"
                      r="2.5"
                      stroke="#2F2A85"
                      strokeWidth="2.1"
                    />
                  </svg>
                </FloatingIconCard>

                {/* Bottom-left delivery truck */}
                <FloatingIconCard className="left-0 bottom-10">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M14 18V6C14 4.89543 13.1046 4 12 4H4C2.89543 4 2 4.89543 2 6V17C2 17.5523 2.44772 18 3 18H5M14 18H10M14 18H16M19 18H21C21.5523 18 22 17.5523 22 17V12.5C22 12.05 21.85 11.61 21.57 11.26L18.7 7.67C18.32 7.2 17.75 6.92 17.14 6.92H14"
                      stroke="#2F2A85"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="7.5"
                      cy="18"
                      r="2"
                      stroke="#2F2A85"
                      strokeWidth="2"
                    />
                    <circle
                      cx="17.5"
                      cy="18"
                      r="2"
                      stroke="#2F2A85"
                      strokeWidth="2"
                    />
                  </svg>
                </FloatingIconCard>

                {/* Bottom-right users */}
                <FloatingIconCard className="-right-2 bottom-16">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M16 20V18C16 15.7909 14.2091 14 12 14H7C4.79086 14 3 15.7909 3 18V20"
                      stroke="#2F2A85"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="9.5"
                      cy="7.5"
                      r="3.5"
                      stroke="#2F2A85"
                      strokeWidth="2"
                    />
                    <path
                      d="M21 20V18C21 16.2 19.8 14.7 18.2 14.2"
                      stroke="#2F2A85"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15.5 4.2C17.1 4.7 18.2 6.1 18.2 7.8C18.2 9.5 17.1 10.9 15.5 11.4"
                      stroke="#2F2A85"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </FloatingIconCard>
              </div>
            </div>
          </div>
        </section>

        {/* Key Highlights Strip */}
        <section
          aria-label="Even Cargo milestones"
          className="w-full bg-[#2F2A85]"
        >
          {/* Mobile continuous horizontal marquee matching home page */}
          <div className="md:hidden w-full h-14 overflow-hidden flex items-center">
            <div className="flex w-max items-center animate-[trust-marquee_18s_linear_infinite] hover:[animation-play-state:paused] active:[animation-play-state:paused] motion-reduce:animate-none">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex shrink-0 items-center"
                >
                  {HIGHLIGHTS.map((item) => (
                    <div
                      key={`${dupIndex}-${item.label}`}
                      className="flex items-center"
                    >
                      <div className="flex items-center gap-2.5 px-5">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5B800]">
                          {item.icon}
                        </span>
                        <span className="whitespace-nowrap font-inter text-[13.5px] font-semibold text-white">
                          {item.label}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="h-5 w-px bg-white/20 shrink-0"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Desktop 3-column strip (unchanged) */}
          <div className="hidden md:grid w-full grid-cols-3 divide-x divide-white/15">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-center gap-3.5 px-6 py-4 lg:py-5"
              >
                <span className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#F5B800]">
                  {item.icon}
                </span>
                <span className="font-inter text-base sm:text-lg font-semibold text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Our Story */}
        <section id="our-story" className="w-full bg-white py-11 sm:py-16 lg:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <ScrollReveal className="flex flex-col items-start gap-4 sm:gap-5">
              <BrandMark className="h-7 w-7" />

              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
                Our story
              </h2>

              <p className="font-inter text-[15px] sm:text-[18px] leading-relaxed text-[#1D1A55]">
                The seed of what Even Cargo is today started with many questions
                - what is women empowerment when the reality is starkly the
                opposite? Why are women still unable to access spaces and
                opportunities that are rightfully theirs? Is there a way to
                strengthen the possibilities of change by becoming a better
                ally? The story of Even Cargo is a story of overcoming hurdles
                at every junction.
              </p>

              <p className="font-inter text-[15px] sm:text-[18px] leading-relaxed text-[#5A5690]">
                The name says it all. Even Cargo exists to even out who gets
                access to opportunity, and to prove that women can lead in the
                fastest-growing part of the economy.
              </p>
            </ScrollReveal>

            <ScrollReveal delayMs={160} className="relative overflow-hidden rounded-[26px] sm:rounded-[32px] bg-[#F5B800] p-6 sm:p-11">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 top-7 flex flex-col items-end gap-2.5"
              >
                <div className="h-6 w-28 sm:w-36 rounded-l-full bg-[#FAF5EB]" />
                <div className="h-6 w-20 sm:w-24 rounded-l-full bg-[#FAF5EB]" />
              </div>

              <p className="font-dMSerifDisplay text-[68px] sm:text-[104px] leading-none text-[#2F2A85]">
                2016
              </p>
              <p className="mt-3 font-inter text-lg sm:text-xl font-semibold text-[#1D1A55]">
                The year Even Cargo began.
              </p>

              <div className="my-5 h-[1.5px] w-full bg-[#2F2A85]/25" />

              <div className="flex flex-col gap-3.5">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 21C16 17 19 13.4 19 9.5C19 5.9 15.9 3 12 3C8.1 3 5 5.9 5 9.5C5 13.4 8 17 12 21Z"
                        stroke="#2F2A85"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle
                        cx="12"
                        cy="9.5"
                        r="2.5"
                        stroke="#2F2A85"
                        strokeWidth="2"
                      />
                    </svg>
                  </span>
                  <span className="font-inter text-sm sm:text-base font-medium text-[#1D1A55]">
                    Headquartered in New Delhi
                  </span>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M19 14C20.49 12.54 22 10.79 22 8.5C22 5.42 19.58 3 16.5 3C14.74 3 13.5 3.5 12 5C10.5 3.5 9.26 3 7.5 3C4.42 3 2 5.42 2 8.5C2 10.8 3.5 12.55 5 14L12 21L19 14Z"
                        stroke="#2F2A85"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="font-inter text-sm sm:text-base font-medium text-[#1D1A55]">
                    A social enterprise for women’s livelihoods
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* How We Work */}
        <section className="relative w-full overflow-hidden bg-[#FAF5EB] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-40 -top-32 h-80 w-80 rounded-full border-[1.5px] border-[#2F2A85]/12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-36 -bottom-12 h-72 w-72 rounded-full border-[1.5px] border-[#2F2A85]/12"
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
                How we work
              </h2>
              <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg text-[#5A5690]">
                Four promises behind every Even Cargo delivery partner.
              </p>
            </ScrollReveal>

            <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROMISES.map((item, idx) => (
                <ScrollReveal key={item.title} delayMs={idx * 120} className="h-full">
                  <article className="flex h-full flex-col items-start justify-between gap-4 rounded-2xl border border-[#2F2A85]/20 bg-white p-5 sm:p-6 shadow-[0_12px_28px_-10px_rgba(46,41,133,0.12)]">
                    <div>
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2F2A85]">
                        {item.icon}
                      </div>
                      <h3 className="mt-4 font-inter text-lg font-bold text-[#1D1A55]">
                        {item.title}
                      </h3>
                      <p className="mt-2 font-inter text-sm leading-relaxed text-[#5A5690]">
                        {item.description}
                      </p>
                    </div>
                    <div className="h-1.5 w-12 rounded-full bg-[#F5B800]" />
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Delivering for Platforms You Know */}
        <section className="w-full bg-white py-11 sm:py-16 lg:py-20">
          <ScrollReveal className="mx-auto flex max-w-5xl flex-col items-center px-5 sm:px-8 text-center">
            <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[28px] sm:text-[44px] leading-tight text-[#1D1A55]">
              Delivering for platforms you know
            </h2>
            <p className="mt-2.5 sm:mt-3 max-w-2xl font-inter text-sm sm:text-lg text-[#5A5690]">
              Our women deliver for leading e-commerce and food-delivery
              platforms across the country.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {PLATFORMS.map((platform) => (
                <span
                  key={platform.name}
                  className={`inline-flex items-center justify-center rounded-full border-[1.5px] border-[#2F2A85] px-5 py-2 sm:px-8 sm:py-2.5 font-inter text-base sm:text-xl font-medium text-[#1D1A55] ${platform.gold ? "bg-[#F5B800]" : "bg-[#FAF5EB]"
                    }`}
                >
                  {platform.name}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* Our Impact */}
        <section className="relative w-full overflow-hidden bg-[#F5B800] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-28 -top-20 h-72 w-72 rounded-full border-[1.5px] border-[#2F2A85]/25"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-36 -bottom-10 h-80 w-80 rounded-full border-[1.5px] border-[#2F2A85]/25"
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark dotColor="white" className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
                Our Impact
              </h2>
            </ScrollReveal>

            <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
              {IMPACT_STATS.map((stat, idx) => (
                <ScrollReveal key={stat.label} delayMs={idx * 130} className="h-full">
                  <div className="flex h-full flex-col items-center justify-between gap-2.5 sm:gap-3 rounded-2xl border border-[#2F2A85]/20 bg-white px-5 py-6 sm:px-6 sm:py-8 text-center shadow-[0_12px_28px_-10px_rgba(46,41,133,0.12)]">
                    <div>
                      <p className="font-dMSerifDisplay text-[38px] sm:text-[52px] leading-tight text-[#2F2A85]">
                        {stat.value}
                      </p>
                      <p className="mt-2 font-inter text-sm sm:text-base text-[#5A5690]">
                        {stat.label}
                      </p>
                    </div>
                    <div className="mt-2 h-1.5 w-12 rounded-full bg-[#F5B800]" />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonial Quote */}
        <section className="w-full bg-white py-11 sm:py-16 lg:py-20">
          <ScrollReveal className="mx-auto flex max-w-7xl flex-col items-center px-5 sm:px-8 text-center">
            <svg
              width="38"
              height="38"
              viewBox="0 0 38 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="mb-4"
            >
              <path
                d="M10.5 7C8 7 6 9 6 11.5V19C6 21.5 8 23.5 10.5 23.5C12 23.5 13 24.5 13 26V27C13 28.5 12 29.5 10.5 29.5C9 29.5 8 30.5 8 32C8 33.5 9 34.5 10.5 34.5C15 34.5 18.5 31 18.5 26V11.5C18.5 9 16.5 7 14 7H10.5Z"
                fill="#F5B800"
              />
              <path
                d="M25.5 7C23 7 21 9 21 11.5V19C21 21.5 23 23.5 25.5 23.5C27 23.5 28 24.5 28 26V27C28 28.5 27 29.5 25.5 29.5C24 29.5 23 30.5 23 32C23 33.5 24 34.5 25.5 34.5C30 34.5 33.5 31 33.5 26V11.5C33.5 9 31.5 7 29 7H25.5Z"
                fill="#F5B800"
              />
            </svg>

            <blockquote className="font-dMSerifDisplay text-[24px] sm:text-[30px] lg:text-[32px] xl:text-[36px] lg:whitespace-nowrap leading-snug text-[#2F2A85]">
              “Financial independence gave me something money cannot buy”
            </blockquote>
            <p className="mt-3 font-inter text-base sm:text-lg text-[#5A5690]">
              Sita, Delhi
            </p>
          </ScrollReveal>
        </section>

        {/* Introducing Even Gigs */}
        <section className="relative w-full overflow-hidden bg-[#2F2A85] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-24 -top-24 h-60 w-60 rounded-full bg-[#F5B800]/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-14 bottom-24 h-10 w-56 rounded-full bg-white/10"
          />

          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 sm:gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left content */}
            <ScrollReveal className="flex flex-col items-center text-center lg:items-start lg:text-left gap-4 sm:gap-5">
              <span className="inline-flex items-center rounded-full bg-[#F5B800] px-4 py-1.5 font-inter text-xs sm:text-[13px] font-semibold tracking-[0.12em] text-[#1D1A55]">
                NEW FROM EVEN CARGO
              </span>

              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[48px] lg:text-[54px] leading-tight text-white">
                Introducing Even Gigs
              </h2>

              <p className="font-inter text-[15px] sm:text-lg leading-relaxed text-white/90">
                Even Cargo showed us that women succeed when they get a fair
                chance. Even Gigs takes that further: an app that helps women
                across India find work close to home.
              </p>

              <ul className="flex w-full max-w-md lg:max-w-none flex-col gap-3 text-left">
                {EVEN_GIGS_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F5B800]">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M16.6666 5L7.49992 14.1667L3.33325 10"
                          stroke="#1D1A55"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="font-inter text-sm sm:text-base font-medium text-white">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-2 flex w-full max-w-[340px] sm:max-w-none flex-col sm:flex-row flex-wrap items-center gap-3">
                <Link
                  href="/#download"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#F5B800] px-7 py-3 font-inter text-sm sm:text-base font-semibold text-[#1D1A55] transition-opacity hover:opacity-95"
                >
                  <span>Download the app</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M5 12H19M13 6L19 12L13 18"
                      stroke="#1D1A55"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>

                <Link
                  href="/#for-employers"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border-2 border-white px-7 py-3 font-inter text-sm sm:text-base font-semibold text-white transition-colors hover:bg-white/10"
                >
                  I’m hiring
                </Link>
              </div>
            </ScrollReveal>

            {/* Right phone mockup stage */}
            <ScrollReveal delayMs={180} className="relative mx-auto flex w-full max-w-[340px] sm:max-w-[420px] items-center justify-center py-4 sm:py-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[290px] w-[290px] sm:h-[380px] sm:w-[380px] rounded-full bg-[#F5B800]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[325px] w-[325px] sm:h-[430px] sm:w-[430px] rounded-full border-[1.5px] border-white/25"
              />

              <PhoneMockup />

              <FloatingIconCard className="-left-2 top-24 border-transparent">
                <svg
                  width="24"
                  height="24"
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
                    stroke="#2F2A85"
                    strokeWidth="2"
                  />
                  <path
                    d="M5 11C5 14.866 8.13401 18 12 18C15.866 18 19 14.866 19 11"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M12 18V21M9 21H15"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </FloatingIconCard>

              <FloatingIconCard className="-right-2 top-16 border-transparent">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M12 21C16 17 19 13.4 19 9.5C19 5.9 15.9 3 12 3C8.1 3 5 5.9 5 9.5C5 13.4 8 17 12 21Z"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle
                    cx="12"
                    cy="9.5"
                    r="2.5"
                    stroke="#2F2A85"
                    strokeWidth="2"
                  />
                </svg>
              </FloatingIconCard>

              <FloatingIconCard
                variant="cream"
                className="-right-2 bottom-16"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M12 2.5L4.5 5.8V11.5C4.5 16.5 7.7 20.9 12 22.3C16.3 20.9 19.5 16.5 19.5 11.5V5.8L12 2.5Z"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 12.2L11 14.2L15.2 10"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </FloatingIconCard>
            </ScrollReveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
