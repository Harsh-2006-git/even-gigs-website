import { BrandMark } from "./BrandMark";
import ScrollReveal from "./ScrollReveal";

type PillVariant = "cream" | "gold" | "indigo";

interface CategoryPill {
  label: string;
  variant?: PillVariant;
}

const ROW_ONE_CATEGORIES: CategoryPill[] = [
  { label: "Delivery" },
  { label: "Retail" },
  { label: "Beauty" },
  { label: "Care work" },
  { label: "EV mechanics", variant: "gold" },
  { label: "Office jobs" },
];

const ROW_TWO_CATEGORIES: CategoryPill[] = [
  { label: "Kitchens" },
  {
    label: "Paid apprenticeships that end with a certificate",
    variant: "indigo",
  },
];

const PILL_STYLES: Record<PillVariant, string> = {
  cream:
    "bg-[#FBF7EE] border border-[#E6DEC9] text-[#1D1A55] shadow-[0_4px_14px_-6px_rgba(47,42,133,0.10)]",
  gold: "bg-[#F5B800] border border-[#F5B800] text-[#1D1A55] shadow-[0_6px_18px_-6px_rgba(245,184,0,0.45)]",
  indigo:
    "bg-[#2F2A85] border border-[#2F2A85] text-white shadow-[0_6px_18px_-6px_rgba(47,42,133,0.35)]",
};

function CategoryChip({ label, variant = "cream" }: CategoryPill) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-2xl sm:rounded-full px-4 py-2 text-[13px] leading-snug sm:px-7 sm:py-3 sm:text-base lg:text-[17px] font-inter font-medium text-center transition-transform hover:-translate-y-0.5 ${PILL_STYLES[variant]}`}
    >
      {label}
    </span>
  );
}

export default function WhatYouWillFind() {
  return (
    <section
      id="what-you-will-find"
      className="relative w-full overflow-hidden bg-white py-9 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-16"
    >
      {/* Decorative side arcs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-6 h-40 w-40 md:-left-36 md:top-10 md:h-72 md:w-72 rounded-full border border-[#2F2A85]/15 md:border-[#2F2A85]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-4 md:bottom-auto md:-right-24 md:top-28 h-36 w-36 md:h-56 md:w-56 rounded-full border border-[#F5B800]/50 md:border-[#F5B800]/70"
      />

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center px-5 sm:px-8 text-center">
        <ScrollReveal className="flex flex-col items-center">
          <BrandMark className="mb-2.5 sm:mb-4 h-7 w-7" />

          <h2 className="font-dMSerifDisplay font-bold sm:font-normal text-[28px] sm:text-[42px] lg:text-[46px] leading-tight text-[#1D1A55]">
            What you will find
          </h2>

          <p className="mt-2 sm:mt-3 font-inter text-sm sm:text-lg text-[#5A5690]">
            Real jobs in the fields women are asking for:
          </p>
        </ScrollReveal>

        <ScrollReveal delayMs={160} className="mt-6 sm:mt-9 flex w-full flex-wrap sm:flex-col items-center justify-center gap-2.5 sm:gap-4">
          <div className="contents sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            {ROW_ONE_CATEGORIES.map((category) => (
              <CategoryChip
                key={category.label}
                label={category.label}
                variant={category.variant}
              />
            ))}
          </div>

          <div className="contents sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            {ROW_TWO_CATEGORIES.map((category) => (
              <CategoryChip
                key={category.label}
                label={category.label}
                variant={category.variant}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
