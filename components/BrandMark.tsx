import Link from "next/link";

interface BrandMarkProps {
  dotColor?: "gold" | "white";
  className?: string;
}

export function BrandMark({
  dotColor = "gold",
  className = "",
}: BrandMarkProps) {
  const dotFill = dotColor === "white" ? "#FFFFFF" : "#F5B800";

  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="13" cy="5" r="3.5" fill={dotFill} />
      <rect x="2" y="11.5" width="22" height="4" rx="2" fill="#2F2A85" />
      <rect x="2" y="18.5" width="22" height="4" rx="2" fill="#2F2A85" />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 shrink-0">
      <BrandMark className="w-7 h-7" />
      <span className="font-nunito text-[22px] font-extrabold tracking-tight leading-none">
        <span className="text-[#2F2A85]">even</span>{" "}
        <span className="text-[#F5B800]">gigs</span>
      </span>
    </Link>
  );
}
