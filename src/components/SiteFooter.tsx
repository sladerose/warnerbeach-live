"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PLANNED_SECTIONS } from "@/lib/town";

const LINKS = [
  { href: "/live", label: "Live map" },
  { href: "/news", label: "Newsroom" },
  { href: "/webcam", label: "Webcams" },
  ...PLANNED_SECTIONS.map((s) => ({ href: `/${s.slug}`, label: s.navLabel })),
];

export function SiteFooter() {
  // The live page is a full-viewport map, so it has no footer.
  if (usePathname() === "/live") return null;

  return (
    <footer className="on-dark bg-ink px-4 py-8 text-sand sm:px-8">
      <p className="font-display text-lg font-semibold">Warner Beach</p>
      <ul className="mt-2 flex flex-wrap gap-x-5">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="flex min-h-11 items-center text-sm hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-sand/80">
        A community site. It is not run by the municipality.
      </p>
    </footer>
  );
}
