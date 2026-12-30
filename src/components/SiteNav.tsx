"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { PLANNED_SECTIONS } from "@/lib/town";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/live", label: "Live map" },
  { href: "/webcam", label: "Webcams" },
  ...PLANNED_SECTIONS.map((s) => ({ href: `/${s.slug}`, label: s.navLabel })),
];

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav
      aria-label="Main"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      className="sticky top-0 z-35 flex h-14 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-4 sm:px-8"
    >
      <Link href="/" onClick={() => setOpen(false)} className="font-semibold tracking-tight text-zinc-900">
        Warner Beach
      </Link>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="main-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="-mr-2 flex size-11 items-center justify-center rounded-full text-zinc-600 hover:bg-zinc-100 lg:hidden"
      >
        {open ? <X className="size-5" /> : <List className="size-5" />}
      </button>

      <ul
        id="main-menu"
        className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-zinc-200 bg-white p-2 shadow-lg lg:static lg:flex lg:flex-row lg:gap-1 lg:border-0 lg:p-0 lg:shadow-none`}
      >
        {LINKS.map((link) => {
          const current = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={current ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium ${
                  current ? "bg-blue-50 text-blue-700" : "text-zinc-600 hover:bg-zinc-100"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
