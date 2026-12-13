"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import { APP_URL } from "../../lib/site";

const navLinks = [
  { label: "Companions", href: "/#companions" },
  { label: "Games", href: "/#games" },
  { label: "Community", href: "/#community" },
  { label: "Safety", href: "/safety" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-mist/90 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8 lg:px-12" aria-label="Main">
        <Link href="/" aria-label="NOT ALONE home" onClick={() => setOpen(false)}>
          <Logo size={24} />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="text-[15px] font-medium text-ink-soft transition-colors hover:text-ink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button href={APP_URL} external className="px-5 py-2 text-sm">
            Start chatting
          </Button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink/20 text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M3 3l12 12M15 3L3 15" /> : <path d="M2 5h14M2 9h14M2 13h14" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line bg-mist px-5 pb-6 pt-4 md:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.label} className="border-b border-line last:border-0">
                <Link href={link.href} onClick={() => setOpen(false)} className="block py-3.5 text-lg font-semibold text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Button href={APP_URL} external className="mt-5 w-full">
            Start chatting
          </Button>
        </div>
      )}
    </header>
  );
}
