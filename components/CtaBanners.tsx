import { BrandMark } from "./BrandMark";
import ScrollReveal from "./ScrollReveal";

export default function CtaBanners() {
  return (
    <>
      {/* Employer CTA */}
      <section
        id="for-employers"
        className="relative w-full overflow-hidden bg-[#F5B800] py-10 sm:py-14 lg:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 sm:-left-28 top-1/2 h-44 w-44 sm:h-72 sm:w-72 -translate-y-1/2 rounded-full border border-[#1D1A55]/25 sm:border-[#1D1A55]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute left-14 bottom-12 h-2.5 w-2.5 rounded-full bg-white"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 sm:-right-20 -top-6 sm:top-4 h-36 w-36 sm:h-60 sm:w-60 rounded-full border border-[#1D1A55]/25 sm:border-[#1D1A55]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute right-[13%] bottom-14 h-3.5 w-3.5 rounded-full bg-[#2F2A85]"
        />

        <ScrollReveal
          delayMs={80}
          className="relative mx-auto flex max-w-5xl flex-col items-center px-5 sm:px-6 text-center"
        >
          <BrandMark dotColor="white" className="mb-2.5 sm:mb-3 h-7 w-7" />

          <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[27px] sm:text-[38px] lg:text-[42px] leading-[1.18] text-[#1D1A55]">
            Hiring? Reach women who are ready to start.
          </h2>

          <p className="mt-3 sm:mt-3.5 max-w-2xl font-inter text-[13.5px] sm:text-base lg:text-[17px] leading-relaxed text-[#1D1A55]/90">
            Post your openings on Even Gigs and connect with women looking for
            work in your area. Every employer goes through our verification,
            which builds trust with candidates from the first listing.
          </p>

          <a
            href="#contact"
            className="mt-5 sm:mt-6 inline-flex h-11 sm:h-auto w-full max-w-[320px] sm:w-auto sm:max-w-none items-center justify-center rounded-full bg-[#2F2A85] px-7 sm:py-2.5 font-inter text-sm sm:text-[15px] font-semibold text-white transition-opacity hover:opacity-95"
          >
            Post a job
          </a>
        </ScrollReveal>
      </section>

      {/* Candidate App Download CTA */}
      <section
        id="download"
        className="relative w-full overflow-hidden bg-[#2F2A85] py-10 sm:py-14 lg:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-20 sm:-left-24 top-1/2 h-36 w-36 sm:h-60 sm:w-60 -translate-y-1/2 rounded-full bg-[#F5B800]/25 sm:bg-[#F5B800]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:flex absolute -right-8 bottom-6 flex-col gap-3.5"
        >
          <div className="h-7 w-72 rounded-full bg-white/15" />
          <div className="h-7 w-72 rounded-full bg-white/15" />
        </div>

        <ScrollReveal
          delayMs={80}
          className="relative mx-auto flex max-w-5xl flex-col items-center px-5 sm:px-6 text-center"
        >
          <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[27px] sm:text-[38px] lg:text-[42px] leading-[1.18] text-white">
            Your next job could be a few streets away.
          </h2>

          <p className="mt-2.5 sm:mt-3 font-inter text-[13.5px] sm:text-base lg:text-[17px] text-white/85">
            Download Even Gigs and find work on equal terms.
          </p>

          <a
            href="#download"
            className="mt-5 sm:mt-6 inline-flex h-11 sm:h-auto w-full max-w-[320px] sm:w-auto sm:max-w-none items-center justify-center rounded-full bg-[#F5B800] px-7 sm:py-2.5 font-inter text-sm sm:text-[15px] font-semibold text-[#1D1A55] transition-opacity hover:opacity-95"
          >
            Download the app
          </a>
        </ScrollReveal>
      </section>
    </>
  );
}
