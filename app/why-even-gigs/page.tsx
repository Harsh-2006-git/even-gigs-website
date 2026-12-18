import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/BrandMark";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Why Even Gigs | EvenGigs",
  description:
    "Millions of women in India want to work. Distance, safety, care, and unclear pay get in the way. See the data and how Even Gigs helps.",
};

interface DonutChartProps {
  percentage: number;
  label: string;
  size?: number;
  strokeWidth?: number;
  accentColor?: string;
  labelClassName?: string;
}

function DonutChart({
  percentage,
  label,
  size = 180,
  strokeWidth = 18,
  accentColor = "#F5B800",
  labelClassName = "text-[36px]",
}: DonutChartProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percentage / 100);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E9E6F8"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={accentColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <span
        className={`absolute font-dMSerifDisplay leading-none text-[#2F2A85] ${labelClassName}`}
      >
        {label}
      </span>
    </div>
  );
}

const WORKFORCE_BARS = [
  { label: "Rural", value: "39.5%", widthPercent: 39.5, color: "bg-[#2F2A85]" },
  {
    label: "Overall",
    value: "35.0%",
    widthPercent: 35.0,
    color: "bg-[#F5B800]",
  },
  { label: "Urban", value: "25.9%", widthPercent: 25.9, color: "bg-[#2F2A85]" },
];

const WAFFLE_CELLS = Array.from({ length: 100 }, (_, i) => i < 82);

const BARRIERS: Array<{
  title: string;
  problem: string;
  solution: string;
  icon: ReactNode;
}> = [
  {
    title: "Unpaid care work",
    problem: "Care duties keep women out of jobs.",
    solution: "Flexible and day-shift roles",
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
          d="M19 14C20.49 12.54 22 10.79 22 8.5C22 5.42 19.58 3 16.5 3C14.74 3 13.5 3.5 12 5C10.5 3.5 9.26 3 7.5 3C4.42 3 2 5.42 2 8.5C2 10.8 3.5 12.55 5 14L12 21L19 14Z"
          stroke="#F5B800"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Safety worries",
    problem: "Safety limits where women can work.",
    solution: "Every employer verified",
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
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12.2L11 14.2L15.2 10"
          stroke="#F5B800"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Long commutes",
    problem: "Distance rules out many jobs.",
    solution: "Search by distance",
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
          d="M12 21C16 17 19 13.4 19 9.5C19 5.9 15.9 3 12 3C8.1 3 5 5.9 5 9.5C5 13.4 8 17 12 21Z"
          stroke="#F5B800"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.5" stroke="#F5B800" strokeWidth="2.1" />
      </svg>
    ),
  },
  {
    title: "Unclear pay",
    problem: "Informal work hides pay and hours.",
    solution: "Pay and hours shown upfront",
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
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 7V5C16 3.89543 15.1046 3 14 3H6C4.89543 3 4 3.89543 4 5V9"
          stroke="#F5B800"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16.5" cy="13.5" r="1.25" fill="#F5B800" />
      </svg>
    ),
  },
  {
    title: "Few training paths",
    problem: "Training steers women to “suitable” trades.",
    solution: "Paid apprenticeships with a certificate",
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
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 11.5V16C7 17.6569 9.23858 19 12 19C14.7614 19 17 17.6569 17 16V11.5"
          stroke="#F5B800"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 9V14.5"
          stroke="#F5B800"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function WhyEvenGigsPage() {
  return (
    <div className="min-h-screen w-full bg-white text-[#1D1A55]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-white py-7 sm:py-10 lg:flex lg:min-h-[calc(100dvh-68px)] lg:items-center lg:py-10 max-lg:min-h-[calc(100dvh-65px)] max-lg:flex max-lg:items-center">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-6 sm:gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12 lg:px-14">
            {/* Left copy */}
            <div className="flex flex-col items-start text-left gap-3 sm:gap-4 lg:gap-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B800] bg-[#FAF5EB] px-3.5 py-1 sm:px-4 sm:py-1.5 font-inter text-[11px] sm:text-[13px] font-semibold tracking-[0.12em] text-[#2F2A85]">
                <span className="h-2 w-2 rounded-full bg-[#F5B800]" />
                WHY EVEN GIGS
              </span>

              <p className="font-tiroDevanagariHindi text-[20px] sm:text-[28px] lg:text-[34px] text-[#5A5690]">
                काम, बराबरी का।
              </p>

              <h1 className="font-dMSerifDisplay font-normal text-[31px] leading-[1.15] sm:text-[46px] lg:text-[54px] xl:text-[62px] text-[#2F2A85]">
                Work should fit a woman’s life.
              </h1>

              <p className="max-w-xl font-inter text-[13.5px] sm:text-lg leading-[1.48] sm:leading-relaxed text-[#5A5690]">
                <span className="sm:hidden">
                  Millions of women want to work. Even Gigs removes distance,
                  safety, care and pay barriers.
                </span>
                <span className="hidden sm:inline">
                  Millions of women want to work. Distance, safety, care and
                  unclear pay get in the way. Even Gigs is built around them.
                </span>
              </p>

              <div className="mt-1 flex w-full flex-nowrap items-center gap-2.5 sm:w-auto sm:gap-3.5">
                <Link
                  href="/#download"
                  className="inline-flex h-10 sm:h-auto flex-1 sm:flex-none items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#2F2A85] px-4 sm:px-7 sm:py-3.5 font-inter text-[13px] sm:text-base font-semibold text-white transition-opacity hover:opacity-95"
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
                      stroke="#F5B800"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>

                <a
                  href="#data"
                  className="inline-flex h-10 sm:h-auto flex-1 sm:flex-none items-center justify-center whitespace-nowrap rounded-full border-2 border-[#2F2A85] px-4 sm:px-7 sm:py-3 font-inter text-[13px] sm:text-base font-semibold text-[#2F2A85] transition-colors hover:bg-[#2F2A85]/5"
                >
                  See the data
                </a>
              </div>
            </div>

            {/* Right 35% donut visual */}
            <div className="relative mx-auto flex w-full max-w-[260px] sm:max-w-[400px] lg:max-w-[480px] items-center justify-center py-3 sm:py-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[236px] w-[236px] sm:h-[390px] sm:w-[390px] lg:h-[420px] lg:w-[420px] xl:h-[460px] xl:w-[460px] rounded-full bg-[#F5B800]/14"
              />

              <div className="relative flex h-[208px] w-[208px] sm:h-[330px] sm:w-[330px] lg:h-[360px] lg:w-[360px] xl:h-[400px] xl:w-[400px] items-center justify-center rounded-full bg-white shadow-[0_18px_42px_-16px_rgba(47,42,133,0.14)]">
                <svg
                  viewBox="0 0 320 320"
                  className="h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="160"
                    cy="160"
                    r="138"
                    fill="none"
                    stroke="#E9E6F8"
                    strokeWidth="24"
                  />
                  <circle
                    cx="160"
                    cy="160"
                    r="138"
                    fill="none"
                    stroke="#F5B800"
                    strokeWidth="24"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 138}
                    strokeDashoffset={2 * Math.PI * 138 * (1 - 0.35)}
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 sm:px-10 text-center">
                  <p className="font-dMSerifDisplay text-[48px] sm:text-[82px] leading-none text-[#2F2A85]">
                    35%
                  </p>
                  <p className="mt-1 sm:mt-2 font-inter text-[11px] sm:text-base leading-snug text-[#5A5690]">
                    of women in India are in the workforce
                  </p>
                </div>
              </div>

              {/* Source pill */}
              <div className="absolute -bottom-1 sm:bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#2F2A85] px-3.5 py-1.5 sm:px-4 sm:py-2 font-inter text-[11px] sm:text-sm font-semibold text-white shadow-md">
                Source: PLFS, Oct 2026
              </div>

              {/* Floating icon cards */}
              <div
                aria-hidden="true"
                className="hidden sm:flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl border border-[#2F2A85] bg-white shadow-[0_12px_28px_rgba(46,41,133,0.10)] absolute left-0 top-12"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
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
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl border border-[#2F2A85] bg-[#F5B800] shadow-[0_12px_28px_rgba(46,41,133,0.10)] absolute right-0 bottom-14"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="3"
                    y="7"
                    width="18"
                    height="13"
                    rx="2.5"
                    stroke="#2F2A85"
                    strokeWidth="2"
                  />
                  <path
                    d="M8 7V5C8 3.89543 8.89543 3 10 3H14C15.1046 3 16 3.89543 16 5V7"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* The Picture Today */}
        <section id="data" className="w-full bg-[#FAF5EB] py-11 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
                The picture today
              </h2>
              <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg text-[#5A5690]">
                Fewer than 4 in 10 women are in the workforce.
              </p>
            </ScrollReveal>

            <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-7 lg:grid-cols-3">
              {/* Card 1: Rural vs Urban */}
              <ScrollReveal delayMs={0} className="h-full">
                <article className="flex h-full flex-col justify-between gap-5 rounded-2xl sm:rounded-3xl border border-[#2F2A85]/25 bg-white p-5 sm:p-7 shadow-[0_12px_28px_-10px_rgba(46,41,133,0.10)]">
                  <div>
                    <h3 className="font-inter text-lg font-bold text-[#1D1A55]">
                      Where women work: rural vs urban
                    </h3>

                    <div className="mt-5 sm:mt-6 flex flex-col gap-3.5 sm:gap-4">
                      {WORKFORCE_BARS.map((bar) => (
                        <div
                          key={bar.label}
                          className="grid grid-cols-[58px_1fr_50px] sm:grid-cols-[64px_1fr_54px] items-center gap-2.5 sm:gap-3"
                        >
                          <span className="font-inter text-sm font-medium text-[#1D1A55]">
                            {bar.label}
                          </span>
                          <div className="h-5 w-full overflow-hidden rounded-full bg-[#E9E6F8]">
                            <div
                              className={`h-full rounded-full ${bar.color}`}
                              style={{ width: `${bar.widthPercent}%` }}
                            />
                          </div>
                          <span className="text-right font-inter text-sm font-bold text-[#2F2A85]">
                            {bar.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-inter text-sm leading-relaxed text-[#1D1A55]">
                      Out of every 100 women, only 26 in cities and 40 in villages
                      are in the workforce.
                    </p>
                    <p className="mt-3 font-inter text-xs text-[#5A5690]">
                      Source: PLFS, Oct 2026
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* Card 2: Informal work (10x10 waffle chart) */}
              <ScrollReveal delayMs={130} className="h-full">
                <article className="flex h-full flex-col justify-between gap-5 rounded-2xl sm:rounded-3xl border border-[#2F2A85]/25 bg-white p-5 sm:p-7 shadow-[0_12px_28px_-10px_rgba(46,41,133,0.10)]">
                  <div>
                    <h3 className="font-inter text-lg font-bold text-[#1D1A55]">
                      Informal work
                    </h3>

                    <div
                      aria-label="82 out of 100 women are in informal jobs"
                      className="mx-auto sm:mx-0 mt-5 grid w-fit grid-cols-10 gap-1 sm:gap-1.5"
                    >
                      {WAFFLE_CELLS.map((filled, idx) => (
                        <span
                          key={idx}
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-[3px] sm:rounded-[4px] ${
                            filled ? "bg-[#2F2A85]" : "bg-[#E9E6F8]"
                          }`}
                        />
                      ))}
                    </div>

                    <p className="mt-5 text-center sm:text-left font-dMSerifDisplay text-[44px] sm:text-[48px] leading-none text-[#2F2A85]">
                      82%
                    </p>
                  </div>

                  <div>
                    <p className="font-inter text-sm leading-relaxed text-[#1D1A55]">
                      of working women are in informal jobs: often no contract,
                      unclear pay.
                    </p>
                    <p className="mt-3 font-inter text-xs text-[#5A5690]">
                      Source: ILO, 2021
                    </p>
                  </div>
                </article>
              </ScrollReveal>

              {/* Card 3: Young rural women */}
              <ScrollReveal delayMs={260} className="h-full">
                <article className="flex h-full flex-col justify-between gap-5 rounded-2xl sm:rounded-3xl border border-[#2F2A85]/25 bg-white p-5 sm:p-7 shadow-[0_12px_28px_-10px_rgba(46,41,133,0.10)]">
                  <div>
                    <h3 className="font-inter text-lg font-bold text-[#1D1A55]">
                      Young rural women (15–29)
                    </h3>

                    <div className="mt-5 flex justify-center">
                      <DonutChart
                        percentage={21.8}
                        label="21.8%"
                        size={170}
                        strokeWidth={18}
                        accentColor="#F5B800"
                        labelClassName="text-[34px]"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="font-inter text-sm leading-relaxed text-[#1D1A55]">
                      Barely moved in a year. Younger women are being left behind.
                    </p>
                    <p className="mt-3 font-inter text-xs text-[#5A5690]">
                      Source: PLFS, Jul–Sep 2026
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* What Holds Women Back */}
        <section className="relative w-full overflow-hidden bg-white py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-36 -top-28 h-80 w-80 rounded-full border-[1.5px] border-[#2F2A85]/12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-32 bottom-10 h-72 w-72 rounded-full border-[1.5px] border-[#2F2A85]/12"
          />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
                What holds women back
              </h2>
              <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg text-[#5A5690]">
                Five barriers. One answer for each.
              </p>
            </ScrollReveal>

            <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-3.5 sm:gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {BARRIERS.map((item, idx) => (
                <ScrollReveal key={item.title} delayMs={idx * 100} className="h-full">
                  <article className="flex h-full flex-col justify-between gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl border border-[#2F2A85]/20 sm:border-[#2F2A85]/25 bg-white p-4 sm:p-5 shadow-[0_12px_28px_-10px_rgba(46,41,133,0.10)]">
                    <div className="flex items-start gap-3.5 sm:block">
                      <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#2F2A85]">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="sm:mt-4 font-inter text-base sm:text-lg font-bold text-[#1D1A55]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 sm:mt-1.5 font-inter text-[13.5px] sm:text-sm leading-relaxed text-[#5A5690]">
                          {item.problem}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-2 sm:gap-3">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 5V19M6 13L12 19L18 13"
                          stroke="#F5B800"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>

                      <div className="w-full rounded-xl sm:rounded-2xl bg-[#F5B800] px-3.5 py-2.5 sm:px-4 sm:py-3 text-left">
                        <p className="font-inter text-[10px] sm:text-[11px] font-bold tracking-[0.12em] text-[#1D1A55]">
                          EVEN GIGS
                        </p>
                        <p className="mt-0.5 font-inter text-[13.5px] sm:text-sm font-semibold leading-snug text-[#1D1A55]">
                          {item.solution}
                        </p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Where the Jobs Are Going */}
        <section className="relative w-full overflow-hidden bg-[#2F2A85] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-32 -top-28 h-80 w-80 rounded-full border-[1.5px] border-white/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-32 bottom-16 h-72 w-72 rounded-full border-[1.5px] border-white/20"
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark dotColor="white" className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-white">
                Where the jobs are going
              </h2>
              <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg text-white/85">
                Growth is coming in the fields women are asking for.
              </p>
            </ScrollReveal>

            <div className="mt-7 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-7 lg:grid-cols-3">
              {/* Card 1: Gig & platform work */}
              <ScrollReveal delayMs={0} className="h-full">
                <article className="flex h-full flex-col justify-between gap-5 rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-7">
                  <div>
                    <h3 className="font-inter text-lg font-bold text-[#1D1A55]">
                      Gig and platform work
                    </h3>

                    <div className="mt-5 sm:mt-6 flex items-end justify-center gap-8 sm:gap-10 border-b-[3px] border-[#E9E6F8] pb-0 pt-2">
                      <div className="flex flex-col items-center gap-2">
                        <span className="font-dMSerifDisplay text-[24px] sm:text-[28px] leading-none text-[#2F2A85]">
                          7.7M
                        </span>
                        <div className="h-12 sm:h-14 w-16 sm:w-20 rounded-t-xl bg-[#2F2A85]" />
                      </div>

                      <div className="flex flex-col items-center gap-2">
                        <span className="font-dMSerifDisplay text-[24px] sm:text-[28px] leading-none text-[#2F2A85]">
                          23.5M
                        </span>
                        <div className="h-28 sm:h-36 w-16 sm:w-20 rounded-t-xl bg-[#F5B800]" />
                      </div>
                    </div>

                    <div className="mt-2.5 flex justify-center gap-8 sm:gap-10 font-inter text-xs font-medium text-[#5A5690]">
                      <span className="w-16 sm:w-20 text-center">2020–21</span>
                      <span className="w-16 sm:w-20 text-center">2029–30</span>
                    </div>

                    <div className="mt-4 flex justify-center">
                      <span className="inline-flex rounded-full bg-[#F5B800] px-4 py-1.5 font-inter text-xs sm:text-sm font-bold text-[#1D1A55]">
                        about 3× in 10 years
                      </span>
                    </div>
                  </div>

                  <p className="font-inter text-xs text-[#5A5690]">
                    Source: NITI Aayog projection, 2022
                  </p>
                </article>
              </ScrollReveal>

              {/* Card 2: EV sector */}
              <ScrollReveal delayMs={130} className="h-full">
                <article className="flex h-full flex-col justify-between gap-5 rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-7">
                  <div>
                    <h3 className="font-inter text-lg font-bold text-[#1D1A55]">
                      EV sector
                    </h3>

                    <div className="mt-4 sm:mt-5 flex items-center gap-3.5">
                      <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#F5B800]">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          aria-hidden="true"
                        >
                          <path
                            d="M13 2L4 14H12L11 22L20 10H12L13 2Z"
                            stroke="#1D1A55"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <p className="font-dMSerifDisplay text-[38px] sm:text-[50px] leading-none text-[#2F2A85]">
                        30–40M
                      </p>
                    </div>

                    <p className="mt-3 font-inter text-base font-medium text-[#1D1A55]">
                      jobs expected by 2030
                    </p>

                    <div className="mt-5">
                      <div className="relative h-6 w-full overflow-hidden rounded-full bg-[#E9E6F8]">
                        <div className="absolute left-[60%] top-0 h-full w-[20%] rounded-full bg-[#F5B800]" />
                      </div>
                      <div className="mt-2 flex justify-between font-inter text-xs text-[#5A5690]">
                        <span>0</span>
                        <span>50M</span>
                      </div>
                    </div>

                    <span className="mt-4 inline-flex rounded-full border-[1.5px] border-[#F5B800] bg-[#FAF5EB] px-4 py-1.5 font-inter text-xs sm:text-sm font-bold text-[#1D1A55]">
                      Hiring up 15–20% a year
                    </span>
                  </div>

                  <p className="font-inter text-xs text-[#5A5690]">
                    Source: Adecco India, 2026. Other estimates are lower.
                  </p>
                </article>
              </ScrollReveal>

              {/* Card 3: Women in EV and solar */}
              <ScrollReveal delayMs={260} className="h-full">
                <article className="flex h-full flex-col justify-between gap-5 rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-7">
                  <div>
                    <h3 className="font-inter text-lg font-bold text-[#1D1A55]">
                      Women in EV and solar
                    </h3>

                    <div className="mt-5 flex justify-center">
                      <DonutChart
                        percentage={13}
                        label="11–15%"
                        size={170}
                        strokeWidth={18}
                        accentColor="#F5B800"
                        labelClassName="text-[32px]"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="font-inter text-sm leading-relaxed text-[#1D1A55]">
                      of the workforce are women today. Plenty of room to grow.
                    </p>
                    <p className="mt-3 font-inter text-xs text-[#5A5690]">
                      Source: NSDC–GIZ, citing IEA 2019
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="relative w-full overflow-hidden border-t border-white/15 bg-[#2F2A85] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -left-24 top-1/2 h-60 w-60 -translate-y-1/2 rounded-full bg-[#F5B800]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:flex absolute -right-10 bottom-8 flex-col gap-4"
          >
            <div className="h-8 w-72 rounded-full bg-white/15" />
            <div className="h-8 w-72 rounded-full bg-white/15" />
          </div>

          <ScrollReveal
            delayMs={80}
            className="relative mx-auto flex max-w-5xl flex-col items-center px-5 sm:px-6 text-center"
          >
            <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[28px] sm:text-[42px] lg:text-[48px] leading-tight text-white">
              Work on equal terms starts here.
            </h2>

            <p className="mt-2.5 sm:mt-3 font-inter text-sm sm:text-lg text-white/85">
              Download Even Gigs and find work on equal terms.
            </p>

            <Link
              href="/#download"
              className="mt-6 sm:mt-7 inline-flex h-11 sm:h-auto w-full max-w-[320px] sm:w-auto sm:max-w-none items-center justify-center rounded-full bg-[#F5B800] px-8 sm:py-3 font-inter text-sm sm:text-base font-semibold text-[#1D1A55] transition-opacity hover:opacity-95"
            >
              Download the app
            </Link>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
