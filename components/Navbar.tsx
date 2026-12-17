"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandMark";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Even Cargo", href: "/about" },
  { label: "Why Even Gigs", href: "/why-even-gigs" },
  { label: "How it works", href: "/how-it-works" },
  { label: "For employers", href: "/#for-employers" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isLightLavender =
    pathname === "/about" ||
    pathname === "/why-even-gigs" ||
    pathname === "/how-it-works";

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full backdrop-blur-sm border-b border-[#2F2A85]/10 ${
          isLightLavender ? "bg-[#F4F3FF]/95" : "bg-white/95"
        }`}
      >
        <div className="flex h-16 lg:h-[68px] w-full items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
          <BrandLogo />

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_LINKS.map((item) => {
              const active = item.href === pathname;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 font-inter text-sm transition-colors ${
                    active
                      ? "font-semibold text-[#2F2A85]"
                      : "font-medium text-[#4B477D] hover:text-[#2F2A85]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-[3px] rounded-full bg-[#F5B800]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/#download"
              className="inline-flex sm:hidden h-9 items-center justify-center rounded-full bg-[#2F2A85] px-4 font-inter text-xs font-semibold text-white transition-opacity hover:opacity-95"
            >
              Download
            </Link>
            <Link
              href="/#download"
              className="hidden sm:inline-flex h-9 lg:h-10 items-center justify-center rounded-full bg-[#2F2A85] px-5 font-inter text-xs sm:text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              Download the app
            </Link>
            <Link
              href="/#for-employers"
              className="hidden sm:inline-flex h-9 lg:h-10 items-center justify-center rounded-full border-[1.5px] border-[#2F2A85] px-5 font-inter text-xs sm:text-sm font-semibold text-[#2F2A85] transition-colors hover:bg-[#2F2A85]/5"
            >
              {"I'm hiring"}
            </Link>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#2F2A85]/15 text-[#2F2A85] hover:bg-[#2F2A85]/5"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M4 7H20M4 12H20M4 17H20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Full-height mobile sidebar drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Backdrop */}
          <div
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-[#1D1A55]/45 backdrop-blur-[2px]"
          />

          {/* Sidebar panel */}
          <aside className="fixed top-0 right-0 flex h-dvh w-[min(82vw,320px)] flex-col justify-between bg-white p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#2F2A85]/10 pb-4">
                <BrandLogo />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2F2A85]/15 text-[#2F2A85] hover:bg-[#2F2A85]/5"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 6L18 18M18 6L6 18"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="mt-6 flex flex-col gap-1.5"
              >
                {NAV_LINKS.map((item) => {
                  const active = item.href === pathname;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-3 font-inter text-base transition-colors ${
                        active
                          ? "bg-[#FAF5EB] font-semibold text-[#2F2A85]"
                          : "font-medium text-[#4B477D] hover:bg-[#2F2A85]/5 hover:text-[#2F2A85]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[#F5B800]"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#2F2A85]/10 pt-5">
              <Link
                href="/#download"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#2F2A85] px-5 font-inter text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                Download the app
              </Link>
              <Link
                href="/#for-employers"
                onClick={() => setMenuOpen(false)}
                className="inline-flex h-11 w-full items-center justify-center rounded-full border-[1.5px] border-[#2F2A85] px-5 font-inter text-sm font-semibold text-[#2F2A85] transition-colors hover:bg-[#2F2A85]/5"
              >
                {"I'm hiring"}
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
