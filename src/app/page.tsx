import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { ArrowRight, Warning } from "@phosphor-icons/react/dist/ssr";
import { Photo } from "@/components/Photo";
import { Webcam } from "@/components/Webcam";
import { COMMUNITY_GROUPS } from "@/lib/community";
import { PHOTOS } from "@/lib/photos";
import { supabase } from "@/lib/supabase";
import { PLANNED_SECTIONS, URGENT_ALERTS } from "@/lib/town";
import { CATEGORY_META, type Report } from "@/lib/types";

export const revalidate = 0;

const BUTTON = "inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold";
const CARD = "rounded-3xl border border-line bg-white shadow-sm";
const HEADING = "text-2xl font-bold text-ink";
const MORE_LINK =
  "inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ocean px-4 text-sm font-bold text-ocean hover:bg-ocean-tint";

const surfAndSport = COMMUNITY_GROUPS.find((g) => g.title === "Surf, sea and sport");

export default async function Home() {
  const { data, error } = await supabase
    .from("reports")
    .select("*")
    .eq("status", "active")
    .order("occurred_at", { ascending: false })
    .limit(3);
  const latest = (data as Report[]) ?? [];

  return (
    <main className="flex-1 bg-sand px-4 py-4 sm:px-8 sm:py-8">
      {URGENT_ALERTS.length > 0 && (
        <ul aria-label="Urgent alerts" className="mb-4 flex flex-col gap-2">
          {URGENT_ALERTS.map((alert) => (
            <li
              key={alert}
              className="flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-800"
            >
              <Warning weight="fill" className="mt-0.5 size-4 shrink-0" />
              {alert}
            </li>
          ))}
        </ul>
      )}

      <header className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl lg:min-h-[36rem]">
        <Photo photo={PHOTOS.hero} sizes="100vw" preload />
        <div className="relative on-dark bg-linear-to-t from-ink/90 via-ink/60 via-60% to-transparent px-5 pb-6 pt-24 text-white sm:px-10 sm:pb-10">
          <h1 className="text-4xl font-bold tracking-tight drop-shadow-md sm:text-6xl">Welcome to Warner Beach</h1>
          <p className="mt-3 max-w-xl text-base sm:text-lg">
            Local news, emergency numbers and neighbourhood reports, all in one place.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/live?report=1" className={`${BUTTON} bg-coral text-white hover:bg-coral-deep`}>
              Report something
            </Link>
            <Link href="/emergency" className={`${BUTTON} bg-white text-ink hover:bg-sand-deep`}>
              Emergency numbers
            </Link>
            <Link href="/live" className={`${BUTTON} border border-white/60 text-white hover:bg-white/10`}>
              Open the live map
            </Link>
          </div>
        </div>
      </header>

      <section aria-labelledby="live-heading" className="mt-10">
        <h2 id="live-heading" className={HEADING}>
          Happening now
        </h2>
        {error || latest.length === 0 ? (
          <p className={`${CARD} mt-4 p-5 text-sm text-muted`}>
            {error ? "The live feed is unavailable right now." : "No active reports."}
          </p>
        ) : (
          <ul className="mt-4 grid gap-4 md:grid-cols-3">
            {latest.map((report) => (
              <li key={report.id} className={`${CARD} p-5`}>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_META[report.category].badge}`}
                >
                  {CATEGORY_META[report.category].label}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{report.title}</h3>
                <p className="text-sm text-muted">
                  {formatDistanceToNow(new Date(report.occurred_at), { addSuffix: true })}
                </p>
              </li>
            ))}
          </ul>
        )}
        <Link href="/live" className={`${MORE_LINK} mt-3`}>
          See everything on the map
          <ArrowRight weight="bold" className="size-4" />
        </Link>
      </section>

      <section aria-labelledby="explore-heading" className="mt-10">
        <h2 id="explore-heading" className={HEADING}>
          Explore the town
        </h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {PLANNED_SECTIONS.map((section) => (
            <li key={section.slug}>
              <Link
                href={`/${section.slug}`}
                className={`${CARD} block h-full overflow-hidden transition-shadow hover:shadow-lg`}
              >
                <div className="relative aspect-[3/2]">
                  <Photo
                    photo={PHOTOS[section.slug]}
                    sizes="(min-width: 40rem) 33vw, 100vw"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-ink">{section.title}</h3>
                  <p className="mt-1 text-sm text-muted">{section.summary}</p>
                  <span className={`${MORE_LINK} mt-3`}>
                    View
                    <ArrowRight weight="bold" className="size-4" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[3fr_2fr]">
        <section aria-labelledby="cam-heading">
          <h2 id="cam-heading" className={HEADING}>
            Beach cam
          </h2>
          <div className="mt-4">
            <Webcam />
          </div>
          <Link href="/webcam" className={`${MORE_LINK} mt-3`}>
            More KZN cameras
            <ArrowRight weight="bold" className="size-4" />
          </Link>
        </section>

        {surfAndSport && (
          <section aria-labelledby="community-heading">
            <h2 id="community-heading" className={HEADING}>
              Around the community
            </h2>
            <div className={`${CARD} mt-4 p-5`}>
              <p className="rounded-2xl bg-amber-100 px-4 py-2 text-sm text-amber-800">
                {surfAndSport.warning}
              </p>
              <ul className="mt-2 divide-y divide-line">
                {surfAndSport.items.map((item) => (
                  <li key={item.name} className="py-3">
                    <p className="text-lg font-bold text-ink">{item.name}</p>
                    {item.note && <p className="text-sm text-muted">{item.note}</p>}
                  </li>
                ))}
              </ul>
              <Link href="/community" className={MORE_LINK}>
                Schools and more
                <ArrowRight weight="bold" className="size-4" />
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
