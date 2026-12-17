const SAMPLE_JOBS = [
  {
    title: "Retail associate",
    meta: "1.2 km away · ₹14,000 / month",
    tag: "Full time",
  },
  {
    title: "Delivery partner",
    meta: "2.0 km away · ₹16,500 / month",
    tag: "Flexible",
  },
  {
    title: "Kitchen helper",
    meta: "2.6 km away · ₹12,000 / month",
    tag: "Day shift",
  },
];

export default function PhoneMockup() {
  return (
    <div className="relative z-10 w-[260px] sm:w-[268px] rounded-[40px] bg-[#1D1A55] p-2.5 shadow-[0_24px_48px_-14px_rgba(29,26,85,0.35)] ring-1 ring-white/15">
      {/* Side volume & power buttons */}
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-20 h-7 w-[3px] rounded-l-sm bg-[#2F2A85]"
      />
      <div
        aria-hidden="true"
        className="absolute -left-[3px] top-30 h-10 w-[3px] rounded-l-sm bg-[#2F2A85]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-[3px] top-24 h-12 w-[3px] rounded-r-sm bg-[#2F2A85]"
      />

      {/* Inner phone screen */}
      <div className="flex min-h-[495px] flex-col overflow-hidden rounded-[31px] bg-[#F7F7FC]">
        {/* Status bar + Dynamic Island */}
        <div className="flex items-center justify-between bg-white px-4 pt-2.5 pb-1.5">
          <span className="font-inter text-[10px] font-semibold text-[#1D1A55]">
            9:41
          </span>
          <div
            aria-hidden="true"
            className="h-3.5 w-16 rounded-full bg-[#1D1A55]"
          />
          <div
            aria-hidden="true"
            className="flex items-center gap-1 text-[#1D1A55]"
          >
            <svg
              width="11"
              height="9"
              viewBox="0 0 12 10"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="0" y="6" width="2" height="4" rx="0.5" />
              <rect x="3" y="4" width="2" height="6" rx="0.5" />
              <rect x="6" y="2" width="2" height="8" rx="0.5" />
              <rect x="9" y="0" width="2" height="10" rx="0.5" />
            </svg>
            <div className="flex h-2.5 w-4 items-center rounded-[2.5px] border border-[#1D1A55] p-[1px]">
              <div className="h-full w-3 rounded-[1px] bg-[#1D1A55]" />
            </div>
          </div>
        </div>

        {/* App header + voice search */}
        <div className="border-b border-[#2F2A85]/10 bg-white px-3.5 pt-2.5 pb-3.5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-dMSerifDisplay text-[17px] leading-tight text-[#1D1A55]">
                Jobs near you
              </h3>
              <p className="mt-0.5 font-inter text-[10px] text-[#5A5690]">
                Within 3 km of home
              </p>
            </div>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F5B800]/20 font-inter text-[10px] font-semibold text-[#1D1A55]">
              हिं
            </span>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 rounded-full border border-[#2F2A85]/15 bg-[#F7F7FC] py-1 pl-3 pr-1">
            <span className="truncate font-inter text-[10px] leading-tight text-[#5A5690]">
              Tap and speak to search
            </span>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5B800] shadow-xs">
              <svg
                width="12"
                height="12"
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
                  stroke="#1D1A55"
                  strokeWidth="2.2"
                />
                <path
                  d="M5 11C5 14.866 8.13401 18 12 18C15.866 18 19 14.866 19 11"
                  stroke="#1D1A55"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M12 18V21"
                  stroke="#1D1A55"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </div>
        </div>

        {/* Job listings */}
        <div className="flex flex-1 flex-col gap-3 p-3.5">
          {SAMPLE_JOBS.map((job) => (
            <div
              key={job.title}
              className="rounded-xl border border-[#2F2A85]/10 bg-white p-3 shadow-[0_2px_8px_-4px_rgba(47,42,133,0.12)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-inter text-[11px] font-semibold text-[#1D1A55]">
                    {job.title}
                  </p>
                  <p className="mt-0.5 font-inter text-[10px] text-[#5A5690]">
                    {job.meta}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="font-inter text-xs text-[#5A5690]/70"
                >
                  ›
                </span>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5">
                <span className="rounded-full bg-[#F5B800] px-2 py-0.5 font-inter text-[9px] font-semibold text-[#1D1A55]">
                  Verified
                </span>
                <span className="rounded-full bg-[#F6F1E4] px-2 py-0.5 font-inter text-[9px] font-medium text-[#5A5690]">
                  {job.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom app tab bar + home indicator */}
        <div className="border-t border-[#2F2A85]/10 bg-white px-4 pt-2 pb-1.5">
          <div className="flex items-center justify-around font-inter text-[9px] font-medium text-[#5A5690]">
            <span className="font-semibold text-[#2F2A85]">Jobs</span>
            <span>Saved</span>
            <span>Profile</span>
          </div>
          <div
            aria-hidden="true"
            className="mx-auto mt-1.5 h-1 w-20 rounded-full bg-[#1D1A55]/20"
          />
        </div>
      </div>
    </div>
  );
}
