"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  DotsThree,
  FirstAid,
  House,
  MapTrifold,
  PlusCircle,
  Waves,
} from "@phosphor-icons/react";
import { PLANNED_SECTIONS } from "@/lib/town";

const NEWS = { href: "/news", label: "Newsroom" };
const WEBCAMS = { href: "/webcam", label: "Webcams" };
const SECTIONS = PLANNED_SECTIONS.map((s) => ({ href: `/${s.slug}`, label: s.navLabel }));

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/live", label: "Live map" },
  NEWS,
  WEBCAMS,
  ...SECTIONS,
];

const TABS = [
  { href: "/", label: "Home", Icon: House },
  { href: "/live", label: "Live", Icon: MapTrifold },
  { href: "/live?report=1", label: "Report", Icon: PlusCircle },
  { href: "/emergency", label: "Help", Icon: FirstAid },
];

// Everything that has no tab of its own.
const MORE = [NEWS, WEBCAMS, ...SECTIONS.filter((s) => s.href !== "/emergency")];

const TAB = "flex h-16 w-full flex-col items-center justify-center gap-1 text-xs font-medium";

export function SiteNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const inMore = MORE.some((link) => link.href === pathname);

  return (
    <>
      <nav
        aria-label="Main"
        className="sticky top-0 z-35 flex h-14 shrink-0 items-center justify-between border-b border-line bg-white px-4 sm:px-8"
      >
        <Link
          href="/"
          onClick={() => setMoreOpen(false)}
          className="flex min-h-11 items-center gap-2 font-display text-lg font-semibold text-ink"
        >
          <Waves weight="bold" className="size-6 text-ocean" />
          Warner Beach
        </Link>

        <ul className="hidden gap-1 lg:flex">
          {LINKS.map((link) => {
            const current = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium ${
                    current ? "bg-ocean-tint text-ocean" : "text-muted hover:bg-sand-deep"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <nav
        aria-label="Tabs"
        onKeyDown={(e) => e.key === "Escape" && setMoreOpen(false)}
        className="fixed inset-x-0 bottom-0 z-35 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {moreOpen && (
          // Closes the menu on a tap anywhere above the tab bar.
          <div aria-hidden="true" onClick={() => setMoreOpen(false)} className="absolute inset-x-0 bottom-full h-dvh" />
        )}
        {moreOpen && (
          <ul
            id="more-menu"
            className="absolute bottom-full right-2 mb-2 w-52 rounded-2xl border border-line bg-white p-2 shadow-xl"
          >
            {MORE.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMoreOpen(false)}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={`flex min-h-11 items-center rounded-full px-4 text-sm font-medium ${
                    pathname === link.href ? "bg-ocean-tint text-ocean" : "text-ink hover:bg-sand-deep"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <ul className="grid grid-cols-5">
          {TABS.map(({ href, label, Icon }) => {
            const current = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setMoreOpen(false)}
                  aria-current={current ? "page" : undefined}
                  className={`${TAB} ${label === "Report" ? "text-coral" : current ? "text-ocean" : "text-muted"}`}
                >
                  <Icon weight={current || label === "Report" ? "fill" : "regular"} className="size-6" />
                  {label}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-controls="more-menu"
              className={`${TAB} ${inMore || moreOpen ? "text-ocean" : "text-muted"}`}
            >
              <DotsThree weight="bold" className="size-6" />
              More
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
