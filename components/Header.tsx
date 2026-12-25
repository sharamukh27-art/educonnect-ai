"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";
import { Star } from "./Star";

const links = [
  ["/courses", "Courses"],
  ["/faculty", "Faculty"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/admissions", "Admissions"],
] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-white/15 bg-navy text-ivory">
      <div className="wrap flex flex-wrap items-center justify-between py-3">
        <Link href="/" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2.5 font-display text-2xl">
          <Star className="size-5 text-gold" />
          {site.shortName}
          <span className="sr-only"> home</span>
        </Link>

        <button
          type="button"
          className="min-h-11 cursor-pointer border border-white/40 px-4 font-semibold md:hidden"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav id="main-nav" aria-label="Main" className={`${open ? "block" : "hidden"} w-full pt-3 md:block md:w-auto md:pt-0`}>
          <ul className="md:flex md:gap-7">
            {links.map(([href, label]) => (
              <li key={href} className="border-t border-white/15 md:border-0">
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === href ? "page" : undefined}
                  className="flex min-h-12 items-center decoration-gold decoration-2 underline-offset-8 hover:underline aria-[current=page]:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
