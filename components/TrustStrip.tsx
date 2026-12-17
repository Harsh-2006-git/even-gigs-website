const TRUST_HIGHLIGHTS = [
  {
    label: "Verified employers",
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
          d="M12 2L4 5.5V11.5C4 16.8 7.4 21.6 12 23C16.6 21.6 20 16.8 20 11.5V5.5L12 2Z"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 12L11 14L15 10"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: "Clear pay",
    icon: (
      <svg
        width="20"
        height="20"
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
          stroke="#1D1A55"
          strokeWidth="2"
        />
        <path
          d="M3 10H21"
          stroke="#1D1A55"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="16.5" cy="14.5" r="1.25" fill="#1D1A55" />
      </svg>
    ),
  },
  {
    label: "Jobs you can reach",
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
];

export default function TrustStrip() {
  return (
    <section aria-label="Key guarantees" className="w-full">
      {/* Mobile continuous horizontal marquee strip matching target layout */}
      <div className="md:hidden w-full h-14 bg-[#2F2A85] overflow-hidden flex items-center">
        <div className="flex w-max items-center animate-[trust-marquee_18s_linear_infinite] hover:[animation-play-state:paused] active:[animation-play-state:paused] motion-reduce:animate-none">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-center"
            >
              {TRUST_HIGHLIGHTS.map((item) => (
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
      <div className="hidden md:grid w-full bg-[#2F2A85] grid-cols-3 divide-x divide-white/15">
        {TRUST_HIGHLIGHTS.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-center gap-3.5 px-4 py-3 lg:py-3.5"
          >
            <span className="inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-[#F5B800]">
              {item.icon}
            </span>
            <span className="font-inter text-base sm:text-lg lg:text-[19px] font-medium text-white">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
