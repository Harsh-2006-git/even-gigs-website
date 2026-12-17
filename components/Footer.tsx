import Link from "next/link";
import { BrandLogo } from "./BrandMark";

const FOOTER_COLUMNS = [
  {
    heading: "Find work",
    links: [
      { label: "Download the app", href: "/#download" },
      { label: "What you will find", href: "/#what-you-will-find" },
      { label: "Why Even Gigs", href: "/why-even-gigs" },
      { label: "How it works", href: "/how-it-works" },
    ],
  },
  {
    heading: "For employers",
    links: [
      { label: "Post a job", href: "/#for-employers" },
      { label: "For employers", href: "/#for-employers" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About Even Cargo", href: "/about" },
      { label: "Privacy Policy", href: "/#privacy" },
      { label: "Terms of Use", href: "/#terms" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="w-full border-t border-[#2F2A85]/10 bg-white pt-9 pb-5"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12">
        <div className="grid w-full grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 border-b border-[#2F2A85]/10 pb-6 lg:border-b-0 lg:pb-0">
            <BrandLogo />

            <p className="mt-2.5 max-w-sm font-inter text-[13.5px] sm:text-sm leading-relaxed text-[#5A5690]">
              Even Gigs helps women across India find work close to home.
              Verified employers. Clear pay. Jobs you can reach.
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 font-inter text-[13.5px] sm:text-sm text-[#5A5690]">
              <a
                href="tel:+919667167448"
                className="inline-flex items-center gap-2 hover:text-[#2F2A85]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92C10.51 20.92 3.08 13.49 3.08 3C3.08 2.45 3.53 2 4.08 2H7.08C7.63 2 8.08 2.45 8.08 3C8.08 4.25 8.28 5.45 8.65 6.57C8.76 6.91 8.67 7.29 8.41 7.55L6.62 9.34C8.07 12.19 10.81 14.93 13.66 16.38L15.45 14.59C15.71 14.33 16.09 14.24 16.43 14.35C17.55 14.72 18.75 14.92 20 14.92C20.55 14.92 21 15.37 21 15.92L22 16.92Z"
                    fill="#2F2A85"
                  />
                </svg>
                <span>+91 9667167448</span>
              </a>

              <a
                href="mailto:evengigs@gmail.com"
                className="inline-flex items-center gap-2 hover:text-[#2F2A85]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                    stroke="#2F2A85"
                    strokeWidth="2"
                  />
                  <path
                    d="M3 7L12 13L21 7"
                    stroke="#2F2A85"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>evengigs@gmail.com</span>
              </a>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div
              key={column.heading}
              className={`lg:justify-self-center ${
                column.heading === "Company" ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <h3 className="font-inter text-[15px] font-semibold text-[#1D1A55]">
                {column.heading}
              </h3>
              <ul
                className={`mt-2.5 gap-y-2 gap-x-6 ${
                  column.heading === "Company"
                    ? "grid grid-cols-2 sm:flex sm:flex-col sm:gap-1.5"
                    : "flex flex-col sm:gap-1.5"
                }`}
              >
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="font-inter text-[13.5px] sm:text-sm text-[#5A5690] transition-colors hover:text-[#2F2A85]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-7 border-t border-[#2F2A85]/10 pt-4 text-center">
          <p className="font-inter text-[13px] text-[#5A5690]">
            © 2026 Even Cargo. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
