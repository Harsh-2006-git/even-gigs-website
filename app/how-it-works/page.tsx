import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/BrandMark";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PhoneMockup from "@/components/PhoneMockup";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "How it works | EvenGigs",
  description:
    "Find work in four simple steps. Download the app, speak or type to search, check pay, hours and distance, and apply.",
};

interface FloatingCardProps {
  children: ReactNode;
  className?: string;
  variant?: "white" | "gold";
}

function FloatingIconCard({
  children,
  className = "",
  variant = "white",
}: FloatingCardProps) {
  const bgClass = variant === "gold" ? "bg-[#F5B800]" : "bg-white";

  return (
    <div
      aria-hidden="true"
      className={`hidden lg:flex h-14 w-14 lg:h-16 lg:w-16 items-center justify-center rounded-2xl border border-[#2F2A85] ${bgClass} shadow-[0_14px_30px_rgba(46,41,133,0.12)] absolute z-20 pointer-events-none ${className}`}
    >
      {children}
    </div>
  );
}

const JOB_SEEKER_STEPS = [
  {
    step: "1",
    title: "Download and choose a language",
    description: "Pick Hindi or English. You can change it any time.",
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="2.5"
          width="12"
          height="19"
          rx="2.5"
          stroke="#F5B800"
          strokeWidth="2"
        />
        <circle cx="12" cy="18" r="1" fill="#F5B800" />
      </svg>
    ),
  },
  {
    step: "2",
    title: "Search by speaking or typing",
    description: "Tap the mic and say what you want. Jobs near you appear.",
    icon: (
      <svg
        width="30"
        height="30"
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
    step: "3",
    title: "Check pay, hours and distance",
    description:
      "Every listing shows all three, so you decide with the full picture.",
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M2.5 12C4.6 7.8 8 5.5 12 5.5C16 5.5 19.4 7.8 21.5 12C19.4 16.2 16 18.5 12 18.5C8 18.5 4.6 16.2 2.5 12Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="3" stroke="#F5B800" strokeWidth="2" />
      </svg>
    ),
  },
  {
    step: "4",
    title: "Apply and start work",
    description:
      "Choose a job that fits your day, apply in the app and begin.",
    icon: (
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M21 3L14 21L10.5 13.5L3 10L21 3Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21 3L10.5 13.5"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const LISTING_LEGEND = [
  { num: "1", title: "Role", subtitle: "What the job is" },
  {
    num: "2",
    title: "Distance",
    subtitle: "How far it is from your home",
  },
  { num: "3", title: "Pay", subtitle: "What you earn each month" },
  {
    num: "4",
    title: "Hours",
    subtitle: "Full time, flexible or day shift",
  },
  {
    num: "5",
    title: "Verified",
    subtitle: "We checked the employer first",
  },
];

const VERIFICATION_STEPS = [
  {
    title: "Employer applies",
    description: "Shares details about the business and the job.",
    gold: false,
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 2V8H20M8 13H16M8 17H16M8 9H10"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Our team verifies",
    description: "We look into each employer before anything goes live.",
    gold: false,
    icon: (
      <svg
        width="28"
        height="28"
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
    title: "Job goes live",
    description: "Women see the listing with a Verified tag.",
    gold: true,
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9.5" stroke="#FFFFFF" strokeWidth="2" />
        <path
          d="M8.5 12.2L11 14.7L15.8 9.8"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const JOB_CATEGORIES = [
  { label: "Delivery", variant: "cream" as const },
  { label: "Retail", variant: "cream" as const },
  { label: "Beauty", variant: "cream" as const },
  { label: "Care work", variant: "cream" as const },
  { label: "EV mechanics", variant: "gold" as const },
  { label: "Office jobs", variant: "cream" as const },
  { label: "Kitchens", variant: "cream" as const },
  {
    label: "Paid apprenticeships that end with a certificate",
    variant: "indigo" as const,
  },
];

const APPRENTICESHIP_STEPS = [
  {
    label: "First day",
    heightClass: "lg:h-[115px]",
    gold: false,
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" stroke="#F5B800" strokeWidth="2" />
        <path
          d="M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M18.4 5.6L17 7M7 17L5.6 18.4"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: "Learn on the job",
    heightClass: "lg:h-[175px]",
    gold: false,
    icon: (
      <svg
        width="24"
        height="24"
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
      </svg>
    ),
  },
  {
    label: "Certificate",
    heightClass: "lg:h-[235px]",
    gold: true,
    icon: (
      <svg
        width="24"
        height="24"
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
    label: "Your next job",
    heightClass: "lg:h-[295px]",
    gold: false,
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="7"
          width="18"
          height="13"
          rx="2.5"
          stroke="#F5B800"
          strokeWidth="2"
        />
        <path
          d="M8 7V5C8 3.89543 8.89543 3 10 3H14C15.1046 3 16 3.89543 16 5V7"
          stroke="#F5B800"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const EMPLOYER_STEPS = [
  {
    num: "1",
    title: "Post your openings",
    description: "Add the role, pay, hours and location.",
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
          d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14 2V8H20M8 13H16M8 17H16"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "2",
    title: "Get verified",
    description:
      "Every employer goes through our verification. It builds trust from your first listing.",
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
          d="M12 2.5L4.5 5.8V11.5C4.5 16.5 7.7 20.9 12 22.3C16.3 20.9 19.5 16.5 19.5 11.5V5.8L12 2.5Z"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12.2L11 14.2L15.2 10"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    num: "3",
    title: "Reach women ready to start",
    description: "Connect with women looking for work in your area.",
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

function RightArrowIcon({ color }: { color: string }) {
  return (
    <div className="flex items-center justify-center shrink-0">
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="hidden lg:block"
      >
        <path
          d="M4 12H20M14 6L20 12L14 18"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="lg:hidden"
      >
        <path
          d="M12 4V20M6 14L12 20L18 14"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen w-full bg-white text-[#1D1A55]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden bg-white py-7 sm:py-10 lg:flex lg:min-h-[calc(100dvh-68px)] lg:items-center lg:py-8">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-7 sm:gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-14">
            {/* Left content */}
            <div className="flex flex-col items-start text-left gap-3 sm:gap-4 lg:gap-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F5B800] bg-[#FAF5EB] px-3.5 py-1 sm:px-4 sm:py-1.5 font-inter text-[11px] sm:text-[13px] font-semibold tracking-[0.12em] text-[#2F2A85]">
                <span className="h-2 w-2 rounded-full bg-[#F5B800]" />
                HOW IT WORKS
              </span>

              <p className="font-tiroDevanagariHindi text-[20px] sm:text-[28px] lg:text-[34px] text-[#5A5690]">
                काम, बराबरी का।
              </p>

              <h1 className="font-dMSerifDisplay font-normal text-[31px] leading-[1.15] sm:text-[46px] lg:text-[54px] xl:text-[62px] text-[#2F2A85]">
                Find work in four simple steps.
              </h1>

              <p className="max-w-xl font-inter text-[13.5px] sm:text-lg leading-[1.48] sm:leading-relaxed text-[#5A5690]">
                <span className="sm:hidden">
                  Speak or type to search, check pay and hours, and apply in
                  four simple steps.
                </span>
                <span className="hidden sm:inline">
                  Download the app, speak or type to search, check the details
                  and apply. No surprises.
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

                <Link
                  href="/#for-employers"
                  className="inline-flex h-10 sm:h-auto flex-1 sm:flex-none items-center justify-center whitespace-nowrap rounded-full border-2 border-[#2F2A85] px-4 sm:px-7 sm:py-3 font-inter text-[13px] sm:text-base font-semibold text-[#2F2A85] transition-colors hover:bg-[#2F2A85]/5"
                >
                  I’m hiring
                </Link>
              </div>
            </div>

            {/* Right phone mockup stage */}
            <div className="relative mx-auto flex w-full max-w-[300px] sm:max-w-[440px] items-center justify-center py-3 sm:py-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[280px] w-[280px] sm:h-[440px] sm:w-[440px] rounded-full border-[1.5px] border-[#2F2A85]/18"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[380px] sm:w-[380px] rounded-full bg-[#F5B800]"
              />

              <PhoneMockup />

              <FloatingIconCard className="-left-2 top-24">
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

              <FloatingIconCard variant="gold" className="-right-2 top-14">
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
                    d="M19 7H5C3.89543 7 3 7.89543 3 9V18C3 19.1046 3.89543 20 5 20H19C20.1046 20 21 19.1046 21 18V9C21 7.89543 20.1046 7 19 7Z"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 7V5C16 3.89543 15.1046 3 14 3H6C4.89543 3 4 3.89543 4 5V9"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="16.5" cy="13.5" r="1.25" fill="#2F2A85" />
                </svg>
              </FloatingIconCard>
            </div>
          </div>
        </section>

        {/* Four Steps to Your Next Job */}
        <section className="relative w-full overflow-hidden bg-[#FAF5EB] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-36 -top-28 h-80 w-80 rounded-full border-[1.5px] border-[#2F2A85]/12"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-36 -bottom-16 h-72 w-72 rounded-full border-[1.5px] border-[#2F2A85]/12"
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
                Four steps to your next job
              </h2>
              <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg font-medium text-[#5A5690]">
                For job seekers
              </p>
            </ScrollReveal>

            <div className="relative mt-7 sm:mt-12 grid grid-cols-1 gap-3.5 sm:gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute left-[12.5%] right-[12.5%] top-7 h-[3px] bg-[#F5B800]"
              />

              {JOB_SEEKER_STEPS.map((item, idx) => (
                <ScrollReveal key={item.step} delayMs={idx * 120} className="h-full">
                  <div className="relative flex h-full flex-row sm:flex-col items-start sm:items-center gap-3.5 sm:gap-4 rounded-2xl border border-[#2F2A85]/12 bg-white p-4 sm:border-0 sm:bg-transparent sm:px-2 sm:py-0 sm:text-center shadow-xs sm:shadow-none">
                    <div className="relative flex shrink-0 flex-col items-center gap-2 sm:contents">
                      <div className="relative z-10 flex h-9 w-9 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 sm:border-4 border-white bg-[#F5B800] font-dMSerifDisplay text-[18px] sm:text-[26px] leading-none text-[#2F2A85] shadow-xs">
                        {item.step}
                      </div>

                      <div className="flex h-11 w-11 sm:h-16 sm:w-16 items-center justify-center rounded-xl sm:rounded-2xl bg-[#2F2A85]">
                        {item.icon}
                      </div>
                    </div>

                    <div className="min-w-0 text-left sm:text-center">
                      <h3 className="font-inter text-base sm:text-lg font-bold leading-snug text-[#1D1A55]">
                        {item.title}
                      </h3>

                      <p className="mt-1 sm:mt-2 font-inter text-[13.5px] sm:text-[15px] leading-relaxed text-[#5A5690]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Read a Listing at a Glance */}
        <section className="relative w-full overflow-hidden bg-white py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-36 -top-24 h-72 w-72 rounded-full border-[1.5px] border-[#2F2A85]/12"
          />

          <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
                Read a listing at a glance
              </h2>
              <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg text-[#5A5690]">
                Everything you need, before you apply.
              </p>
            </ScrollReveal>

            <div className="mt-8 sm:mt-12 grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              {/* Annotated listing card */}
              <ScrollReveal delayMs={60} className="flex flex-col gap-4 sm:gap-5 rounded-[24px] sm:rounded-[28px] border-[1.5px] border-[#2F2A85] bg-white p-5 sm:p-9 shadow-[0_12px_28px_-10px_rgba(46,41,133,0.12)]">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-inter text-xl sm:text-[28px] font-bold text-[#1D1A55]">
                    Retail associate
                  </p>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2F2A85] font-inter text-sm font-bold text-white">
                    1
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-[#5A5690]">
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
                    <span className="font-inter text-base sm:text-lg font-medium">
                      1.2 km away
                    </span>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2F2A85] font-inter text-sm font-bold text-white">
                    2
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <p className="font-inter text-xl sm:text-[30px] font-bold text-[#2F2A85]">
                    ₹14,000 / month
                  </p>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2F2A85] font-inter text-sm font-bold text-white">
                    3
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center rounded-full border-[1.5px] border-[#2F2A85] bg-[#FAF5EB] px-5 py-1.5 font-inter text-base font-medium text-[#1D1A55]">
                    Full time
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2F2A85] font-inter text-sm font-bold text-white">
                    4
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-5 py-1.5 font-inter text-base font-bold text-[#1D1A55]">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M12 2.5L4.5 5.8V11.5C4.5 16.5 7.7 20.9 12 22.3C16.3 20.9 19.5 16.5 19.5 11.5V5.8L12 2.5Z"
                        stroke="#1D1A55"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9 12.2L11 14.2L15.2 10"
                        stroke="#1D1A55"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    Verified
                  </span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2F2A85] font-inter text-sm font-bold text-white">
                    5
                  </span>
                </div>
              </ScrollReveal>

              {/* 5-item legend */}
              <ScrollReveal delayMs={180} className="flex flex-col gap-5">
                {LISTING_LEGEND.map((item) => (
                  <div key={item.num} className="flex items-center gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5B800] font-inter text-base font-bold text-[#1D1A55]">
                      {item.num}
                    </span>
                    <div>
                      <p className="font-inter text-lg sm:text-xl font-bold text-[#1D1A55]">
                        {item.title}
                      </p>
                      <p className="font-inter text-sm sm:text-base text-[#5A5690]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Every Employer Is Checked First */}
        <section className="relative w-full overflow-hidden bg-[#2F2A85] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-32 -top-28 h-80 w-80 rounded-full border-[1.5px] border-white/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-32 -bottom-10 h-72 w-72 rounded-full border-[1.5px] border-white/20"
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark dotColor="white" className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-white">
                Every employer is checked first
              </h2>
              <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg text-white/85">
                If it is on Even Gigs, someone has already looked into it.
              </p>
            </ScrollReveal>

            <div className="mt-7 sm:mt-10 grid grid-cols-1 items-center gap-3 sm:gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {VERIFICATION_STEPS.map((item, idx) => (
                <div key={item.title} className="contents">
                  <ScrollReveal delayMs={idx * 130} className="h-full">
                    <article
                      className={`flex h-full flex-row sm:flex-col items-center gap-3.5 rounded-2xl sm:rounded-3xl p-4 sm:px-6 sm:py-8 text-left sm:text-center ${
                        item.gold ? "bg-[#F5B800]" : "bg-white"
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl ${
                          item.gold ? "bg-[#1D1A55]" : "bg-[#2F2A85]"
                        }`}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-inter text-base sm:text-xl font-bold text-[#1D1A55]">
                          {item.title}
                        </h3>
                        <p
                          className={`mt-0.5 sm:mt-1.5 font-inter text-[13.5px] sm:text-base leading-relaxed ${
                            item.gold ? "text-[#1D1A55]/90" : "text-[#5A5690]"
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>
                    </article>
                  </ScrollReveal>
                  {idx < VERIFICATION_STEPS.length - 1 && (
                    <RightArrowIcon color="#F5B800" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Jobs You Can Find */}
        <section className="w-full bg-white py-11 sm:py-16 lg:py-20">
          <ScrollReveal className="mx-auto flex max-w-5xl flex-col items-center px-5 sm:px-8 text-center">
            <BrandMark className="mb-3 sm:mb-3.5 h-7 w-7" />
            <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
              Jobs you can find
            </h2>
            <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg text-[#5A5690]">
              Real jobs in the fields women are asking for.
            </p>

            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
              {JOB_CATEGORIES.map((category) => {
                const style =
                  category.variant === "gold"
                    ? "border-[1.5px] border-[#2F2A85] bg-[#F5B800] text-[#1D1A55]"
                    : category.variant === "indigo"
                      ? "border-[1.5px] border-[#2F2A85] bg-[#2F2A85] text-white"
                      : "border-[1.5px] border-[#2F2A85] bg-[#FAF5EB] text-[#1D1A55]";

                return (
                  <span
                    key={category.label}
                    className={`inline-flex items-center justify-center rounded-2xl sm:rounded-full px-4 py-2 text-[13px] sm:px-6 sm:py-2.5 font-inter sm:text-lg font-medium ${style}`}
                  >
                    {category.label}
                  </span>
                );
              })}
            </div>
          </ScrollReveal>
        </section>

        {/* Learn While You Earn */}
        <section className="relative w-full overflow-hidden bg-[#FAF5EB] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-32 -top-24 h-72 w-72 rounded-full border-[1.5px] border-[#2F2A85]/12"
          />

          <div className="relative mx-auto max-w-5xl px-5 sm:px-8 text-center">
            <ScrollReveal className="flex flex-col items-center">
              <BrandMark className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[30px] sm:text-[46px] leading-tight text-[#1D1A55]">
                Learn while you earn
              </h2>
              <p className="mt-2 sm:mt-2.5 font-inter text-sm sm:text-lg text-[#5A5690]">
                Paid apprenticeships take you from day one to a certificate.
              </p>
            </ScrollReveal>

            <div className="mt-7 sm:mt-10 grid grid-cols-2 items-stretch lg:items-end gap-3 sm:gap-4 lg:grid-cols-4">
              {APPRENTICESHIP_STEPS.map((step, idx) => (
                <ScrollReveal
                  key={step.label}
                  delayMs={idx * 120}
                  className={`h-full w-full ${step.heightClass}`}
                >
                  <div
                    className={`flex h-full min-h-[116px] sm:min-h-0 flex-col items-start justify-start gap-2.5 rounded-2xl sm:rounded-3xl p-4 sm:p-5 text-left ${
                      step.gold
                        ? "bg-[#F5B800] text-[#1D1A55]"
                        : "bg-[#2F2A85] text-white"
                    }`}
                  >
                    {step.icon}
                    <p className="font-inter text-base sm:text-xl font-bold leading-snug">
                      {step.label}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delayMs={160}>
              <p className="mt-6 sm:mt-8 font-inter text-sm sm:text-lg font-medium text-[#1D1A55]">
                Your experience counts when you apply for the next job.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Hiring? Three Steps to Reach Women Ready to Start */}
        <section className="relative w-full overflow-hidden bg-[#F5B800] py-11 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -left-32 -top-28 h-80 w-80 rounded-full border-[1.5px] border-[#2F2A85]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute -right-36 bottom-8 h-72 w-72 rounded-full border-[1.5px] border-[#2F2A85]/20"
          />

          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <ScrollReveal className="flex flex-col items-center text-center">
              <BrandMark dotColor="white" className="mb-3 sm:mb-3.5 h-7 w-7" />
              <h2 className="max-w-4xl font-dMSerifDisplay font-bold sm:font-normal text-[28px] sm:text-[44px] leading-tight text-[#1D1A55]">
                Hiring? Three steps to reach women ready to start.
              </h2>
            </ScrollReveal>

            <div className="mt-7 sm:mt-10 grid grid-cols-1 items-center gap-3 sm:gap-6 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
              {EMPLOYER_STEPS.map((item, idx) => (
                <div key={item.num} className="contents">
                  <ScrollReveal delayMs={idx * 130} className="h-full">
                    <article className="flex h-full flex-col items-start gap-3 sm:gap-4 rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-7 shadow-[0_12px_28px_-10px_rgba(46,41,133,0.12)]">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-[#2F2A85] font-dMSerifDisplay text-xl sm:text-2xl text-[#F5B800]">
                          {item.num}
                        </span>
                        <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-[#F5B800]">
                          {item.icon}
                        </span>
                      </div>
                      <h3 className="font-inter text-lg sm:text-xl font-bold text-[#1D1A55]">
                        {item.title}
                      </h3>
                      <p className="font-inter text-sm sm:text-base leading-relaxed text-[#5A5690]">
                        {item.description}
                      </p>
                    </article>
                  </ScrollReveal>
                  {idx < EMPLOYER_STEPS.length - 1 && (
                    <RightArrowIcon color="#1D1A55" />
                  )}
                </div>
              ))}
            </div>

            <ScrollReveal delayMs={180} className="mt-8 sm:mt-10 flex justify-center">
              <Link
                href="/#for-employers"
                className="inline-flex h-11 sm:h-auto w-full max-w-[320px] sm:w-auto sm:max-w-none items-center justify-center rounded-full bg-[#2F2A85] px-8 sm:py-3 font-inter text-sm sm:text-base font-semibold text-white transition-opacity hover:opacity-95"
              >
                Post a job
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="relative w-full overflow-hidden bg-[#2F2A85] py-11 sm:py-16 lg:py-20">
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
              Your next job could be a few streets away.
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
