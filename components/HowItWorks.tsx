import { BrandMark } from "./BrandMark";
import PhoneMockup from "./PhoneMockup";
import ScrollReveal from "./ScrollReveal";

const STEPS = [
  "Download the app and choose Hindi or English.",
  "Search by speaking or typing, and see jobs near you.",
  "Check the pay, hours and distance on each listing.",
  "Apply, and start work.",
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full overflow-hidden bg-white py-9 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col items-center text-center">
          <BrandMark className="mb-2.5 sm:mb-3 h-7 w-7" />
          <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[28px] sm:text-[42px] leading-tight text-[#1D1A55]">
            How it works
          </h2>
        </ScrollReveal>

        <div className="mt-6 sm:mt-9 grid grid-cols-1 items-center gap-7 sm:gap-10 lg:grid-cols-[160px_minmax(0,1fr)_280px] xl:grid-cols-[180px_minmax(0,1fr)_300px] xl:gap-12">
          {/* Left decorative motif */}
          <ScrollReveal
            delayMs={80}
            className="hidden lg:flex flex-col items-center gap-5"
          >
            <div className="h-20 w-20 rounded-full bg-[#FCE79C]" />
            <div className="h-7 w-40 rounded-full bg-[#F6F1E4]" />
            <div className="h-7 w-40 rounded-full bg-[#F6F1E4]" />
          </ScrollReveal>

          {/* Numbered step cards */}
          <div className="relative flex min-w-0 flex-col gap-3 sm:gap-3.5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[27px] top-7 bottom-7 w-[2px] bg-[#F5B800]"
            />

            {STEPS.map((step, index) => (
              <ScrollReveal key={step} delayMs={index * 110}>
                <div className="relative flex items-center gap-3.5 sm:gap-4 rounded-2xl sm:rounded-xl border border-[#2F2A85]/12 bg-white px-4 py-3.5 shadow-[0_6px_20px_-8px_rgba(47,42,133,0.12)]">
                  <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2F2A85] font-inter text-xs font-semibold text-white">
                    {index + 1}
                  </span>
                  <p className="min-w-0 flex-1 font-inter text-[13.5px] sm:text-[15px] leading-snug font-medium text-[#1D1A55]">
                    {step}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Real mobile phone mockup */}
          <ScrollReveal
            delayMs={200}
            className="relative mx-auto mt-1 lg:mt-0 flex items-center justify-center"
          >
            <div
              aria-hidden="true"
              className="absolute h-[290px] w-[290px] sm:h-80 sm:w-80 rounded-full bg-[#FDF0B8]"
            />
            <PhoneMockup />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
