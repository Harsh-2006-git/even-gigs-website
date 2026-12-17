import Image from "next/image";
import type { ReactNode } from "react";

interface HeroBadgeConfig {
  id: string;
  variant: "white" | "gold";
  desktopClassName: string;
  icon: ReactNode;
}

const HERO_BADGES: HeroBadgeConfig[] = [
  {
    id: "wallet",
    variant: "white",
    desktopClassName: "left-[4.5%] xl:left-[7%] top-[28%] -rotate-6",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-5 w-5 md:h-[26px] md:w-[26px]"
      >
        <path
          d="M19 7H5C3.89543 7 3 7.89543 3 9V18C3 19.1046 3.89543 20 5 20H19C20.1046 20 21 19.1046 21 18V9C21 7.89543 20.1046 7 19 7Z"
          stroke="#2F2A85"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 7V5C16 4.46957 15.7893 3.96086 15.4142 3.58579C15.0391 3.21071 14.5304 3 14 3H6C4.89543 3 4 3.89543 4 5V9"
          stroke="#2F2A85"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="16.5" cy="13.5" r="1.4" fill="#2F2A85" />
      </svg>
    ),
  },
  {
    id: "verified",
    variant: "white",
    desktopClassName: "left-[5%] xl:left-[7.5%] bottom-[15%] -rotate-3",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-5 w-5 md:h-[26px] md:w-[26px]"
      >
        <path
          d="M12 2.5L4.5 5.8V11.5C4.5 16.5 7.7 20.9 12 22.3C16.3 20.9 19.5 16.5 19.5 11.5V5.8L12 2.5Z"
          fill="#2F2A85"
        />
        <path
          d="M9 12.2L11 14.2L15.2 10"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "growth",
    variant: "white",
    desktopClassName: "right-[5%] xl:right-[7.5%] top-[22%] rotate-6",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-5 w-5 md:h-[26px] md:w-[26px]"
      >
        <path
          d="M21 7L13.5 14.5L9.5 10.5L3 17"
          stroke="#2F2A85"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 7H21V12"
          stroke="#2F2A85"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "jobs",
    variant: "gold",
    desktopClassName: "right-[6.5%] xl:right-[10%] top-[49%] rotate-6",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-5 w-5 md:h-[26px] md:w-[26px]"
      >
        <rect x="3" y="7" width="18" height="13" rx="2.5" fill="#1D1A55" />
        <path
          d="M8 7V5C8 3.89543 8.89543 3 10 3H14C15.1046 3 16 3.89543 16 5V7"
          stroke="#1D1A55"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 12.5H21"
          stroke="#F5B800"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "learning",
    variant: "white",
    desktopClassName: "right-[5%] xl:right-[7.5%] bottom-[13%] -rotate-6",
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-5 w-5 md:h-[26px] md:w-[26px]"
      >
        <path d="M12 4.5L3 9L12 13.5L21 9L12 4.5Z" fill="#2F2A85" />
        <path
          d="M7 11.8V16C7 17.6569 9.23858 19 12 19C14.7614 19 17 17.6569 17 16V11.8"
          fill="#2F2A85"
        />
        <path
          d="M21 9V15"
          stroke="#2F2A85"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export default function HeroBanner() {
  return (
    <section className="relative w-full bg-white overflow-hidden flex flex-col justify-between items-center max-lg:h-[calc(100dvh-121px)] lg:h-[calc(100dvh-68px)] lg:min-h-[600px] lg:max-h-[900px]">
      {/* Desktop India map background behind the hero section */}
      <div
        aria-hidden="true"
        className="hidden lg:flex pointer-events-none select-none absolute inset-x-0 top-[6%] z-0 justify-center"
      >
        <Image
          src="/ChatgptImageJul3202611_07_16Amphotoroom11.png"
          width={1024}
          height={606}
          className="w-[95vw] max-w-[1120px] h-auto opacity-45"
          alt=""
        />
      </div>

      {/* Subtle decorative dots (desktop only) */}
      <div
        aria-hidden="true"
        className="hidden lg:block w-2.5 h-2.5 rounded-full bg-[#2F2A85] absolute left-[12%] bottom-[10%]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block w-3 h-3 rounded-full bg-[#F5B800] absolute left-[17%] top-[54%]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block w-3 h-3 rounded-full bg-[#F5B800] absolute right-[15%] top-[53%]"
      />
      <div
        aria-hidden="true"
        className="hidden lg:block w-2.5 h-2.5 rounded-full bg-[#2F2A85] absolute right-[18%] bottom-[12%]"
      />

      {/* Desktop floating icon cards along outer margins */}
      {HERO_BADGES.map((badge) => (
        <div
          key={badge.id}
          aria-hidden="true"
          className={`hidden lg:flex h-14 w-14 xl:h-[62px] xl:w-[62px] items-center justify-center rounded-2xl border border-[#2F2A85]/10 shadow-[0_12px_28px_-6px_rgba(47,42,133,0.16)] absolute z-20 pointer-events-none ${
            badge.variant === "gold" ? "bg-[#F5B800]" : "bg-white"
          } ${badge.desktopClassName}`}
        >
          {badge.icon}
        </div>
      ))}

      {/* 1. Content: Title, Subtitle, Buttons, Mobile Badges */}
      <div className="relative z-20 shrink-0 mx-auto flex w-full max-w-5xl xl:max-w-6xl flex-col items-center justify-start px-4 pt-4 [@media(min-height:740px)]:pt-6 pb-1 sm:px-6 sm:pt-7 lg:px-5 lg:pt-8 lg:pb-0 xl:pt-10 text-center">
        <h1 className="text-[#2F2A85] font-dMSerifDisplay font-normal text-[clamp(22px,7.8vw,34px)] leading-[1.18] sm:text-[40px] lg:text-[44px] xl:text-[52px] lg:leading-[1.15]">
          <span className="block whitespace-nowrap">काम, बराबरी का।</span>
          <span className="block whitespace-nowrap">Work, on equal terms.</span>
        </h1>

        <p className="mt-2.5 [@media(min-height:740px)]:mt-3 sm:mt-3 text-[#5A5690]/90 font-inter text-[13.5px] leading-[1.48] sm:text-[15px] lg:text-[15px] xl:text-[17px] lg:leading-[1.5] max-w-[335px] sm:max-w-xl lg:max-w-none lg:whitespace-nowrap">
          Even Gigs helps women across India find work close to home. Verified
          employers. Clear pay. Jobs you can reach.
        </p>

        <div className="mt-4 [@media(min-height:740px)]:mt-5 sm:mt-6 flex w-full max-w-[360px] flex-col items-center justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-3">
          <a
            href="#download"
            className="cursor-pointer whitespace-nowrap inline-flex h-11 xl:h-11 w-full sm:w-auto px-6 xl:px-7 justify-center items-center rounded-full bg-[#2F2A85] font-inter text-sm xl:text-[15px] font-semibold text-white tracking-[-0.01em] transition-opacity hover:opacity-95"
          >
            Download the app
          </a>

          <a
            href="#for-employers"
            className="cursor-pointer whitespace-nowrap inline-flex h-11 xl:h-11 w-full sm:w-auto px-6 xl:px-7 justify-center items-center rounded-full border-[1.5px] border-[#2F2A85] bg-white font-inter text-sm xl:text-[15px] font-semibold text-[#2F2A85] tracking-[-0.01em] transition-colors hover:bg-[#2F2A85]/5"
          >
            {"I'm hiring"}
          </a>
        </div>

        <p className="mt-2 [@media(min-height:740px)]:mt-2.5 sm:mt-2 text-[#5A5690]/85 font-inter text-xs sm:text-[13px]">
          Available in Hindi and English.
        </p>

        {/* Mobile horizontal icon cards row */}
        <div
          aria-hidden="true"
          className="mt-3.5 [@media(min-height:740px)]:mt-4 flex lg:hidden items-center justify-center gap-3 sm:gap-4"
        >
          {HERO_BADGES.map((badge) => (
            <div
              key={badge.id}
              className={`flex h-12 w-12 items-center justify-center rounded-xl border border-[#2F2A85]/10 shadow-[0_6px_16px_-4px_rgba(47,42,133,0.14)] ${
                badge.variant === "gold" ? "bg-[#F5B800]" : "bg-white"
              }`}
            >
              {badge.icon}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Bottom-anchored visual stage: flex-1 on mobile so it auto-fits remaining viewport height */}
      <div className="relative z-10 w-full flex-1 flex justify-center items-end overflow-hidden lg:min-h-[280px] lg:overflow-visible">
        {/* Mobile India map directly behind the women collage */}
        <Image
          src="/ChatgptImageJul3202611_07_16Amphotoroom11.png"
          width={1024}
          height={606}
          aria-hidden="true"
          className="lg:hidden pointer-events-none select-none absolute bottom-0 left-1/2 -translate-x-1/2 h-full w-auto max-w-none object-contain object-bottom opacity-45 scale-[1.12] -translate-y-1 origin-bottom z-0"
          alt=""
        />

        <div className="relative flex items-end justify-center max-lg:h-full max-lg:max-h-[96vw] max-lg:aspect-square lg:w-[clamp(580px,86dvh,860px)] lg:aspect-square lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-[14%]">
          {/* Outer subtle ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-[44%] w-[102%] aspect-square rounded-full border-[1.5px] border-[#2F2A85]/12"
          />

          {/* Main yellow backdrop circle */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-[46%] w-[86%] aspect-square rounded-full bg-[#F5B800]"
          />

          {/* Women workers illustration */}
          <Image
            src="/ChatgptImageJul3202611_08_32Am1.png"
            width={1024}
            height={1024}
            priority
            className="relative z-10 w-full h-full object-contain object-bottom origin-bottom max-lg:scale-[1.1] max-lg:translate-y-[6%] pointer-events-none select-none"
            alt="Women workers across India illustration"
          />
        </div>
      </div>
    </section>
  );
}
