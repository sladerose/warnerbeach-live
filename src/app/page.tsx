import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { ArrowRight, Warning } from "@phosphor-icons/react/dist/ssr";
import { Webcam } from "@/components/Webcam";
import { supabase } from "@/lib/supabase";
import { PLANNED_SECTIONS, URGENT_ALERTS } from "@/lib/town";
import { CATEGORY_META, type Report } from "@/lib/types";

export const revalidate = 0;

export default async function Home() {
  const { data, error } = await supabase
    .from("reports")
    .select("*")
    .eq("status", "active")
    .order("occurred_at", { ascending: false })
    .limit(3);
  const latest = (data as Report[]) ?? [];

  return (
    <main className="flex-1 bg-zinc-50 px-4 py-8 sm:px-8 sm:py-12">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Warner Beach</h1>
        <p className="mt-1 text-zinc-600">The town square: what you need, in one place.</p>
      </header>

      {URGENT_ALERTS.length > 0 && (
        <ul aria-label="Urgent alerts" className="mt-6 flex flex-col gap-2">
          {URGENT_ALERTS.map((alert) => (
            <li
              key={alert}
              className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm font-medium text-rose-800"
            >
              <Warning weight="fill" className="mt-0.5 size-4 shrink-0" />
              {alert}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
        <section aria-labelledby="sections-heading">
          <h2 id="sections-heading" className="text-lg font-semibold text-zinc-900">
            Around town
          </h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {PLANNED_SECTIONS.map((section) => (
              <li key={section.slug}>
                <Link
                  href={`/${section.slug}`}
                  className="block h-full rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-blue-400"
                >
                  <h3 className="font-semibold text-zinc-900">{section.title}</h3>
                  <p className="mt-1 text-sm text-zinc-600">{section.summary}</p>
                  {!section.published && (
                    <p className="mt-3 text-xs font-medium text-zinc-500">Coming soon</p>
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <h2 className="mt-8 text-lg font-semibold text-zinc-900">
            <Link href="/webcam" className="hover:text-blue-700">
              Beach cam
            </Link>
          </h2>
          <div className="mt-3 sm:max-w-xl">
            <Webcam />
          </div>
        </section>

        <section aria-labelledby="live-heading">
          <h2 id="live-heading" className="text-lg font-semibold text-zinc-900">
            Happening now
          </h2>
          <div className="mt-3 rounded-xl border border-zinc-200 bg-white p-4">
            {error ? (
              <p className="text-sm text-zinc-600">The live feed is unavailable right now.</p>
            ) : latest.length === 0 ? (
              <p className="text-sm text-zinc-600">No active reports.</p>
            ) : (
              <ul className="divide-y divide-zinc-100">
                {latest.map((report) => (
                  <li key={report.id} className="py-3 first:pt-0">
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${CATEGORY_META[report.category].badge}`}
                    >
                      {CATEGORY_META[report.category].label}
                    </span>
                    <p className="mt-1.5 font-medium text-zinc-900">{report.title}</p>
                    <p className="text-xs text-zinc-500">
                      {formatDistanceToNow(new Date(report.occurred_at), { addSuffix: true })}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <Link
              href="/live"
              className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-500"
            >
              Open the live map
              <ArrowRight weight="bold" className="size-4" />
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
