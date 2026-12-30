import type { Metadata } from "next";
import { format } from "date-fns";
import { ArrowSquareOut } from "@phosphor-icons/react/dist/ssr";
import { getSouthCoastNews, getTownNews, type NewsItem } from "@/lib/news";

export const metadata: Metadata = { title: "Newsroom | Warner Beach" };
export const revalidate = 1800;

function Headlines({ title, items }: { title: string; items: NewsItem[] | null }) {
  return (
    <section className="rounded-3xl border border-line bg-white p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {!items || items.length === 0 ? (
        <p className="mt-3 text-sm text-muted">
          {items ? "No recent stories." : "This news feed is unavailable right now."}
        </p>
      ) : (
        <ul className="mt-2 divide-y divide-line">
          {items.map((item) => (
            <li key={item.link}>
              <a href={item.link} target="_blank" rel="noreferrer" className="block py-3 hover:text-ocean">
                <span className="text-lg font-bold leading-snug">{item.title}</span>
                <span className="mt-1 block text-sm text-muted">
                  {item.source}, {format(item.date, "d MMMM yyyy")}
                </span>
                <span className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ocean px-4 text-sm font-bold text-ocean">
                  <ArrowSquareOut weight="bold" className="size-4" />
                  Read story
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default async function NewsPage() {
  const [town, coast] = await Promise.all([getTownNews(), getSouthCoastNews()]);

  return (
    <main className="flex-1 bg-sand px-4 py-8 sm:px-8 sm:py-12">
      <h1 className="text-4xl font-bold tracking-tight text-ink">Newsroom</h1>
      <p className="mt-1 text-muted">
        Cheerful headlines from around town, picked automatically from other publishers. Each link opens
        their story. This page is not a safety or emergency service.
      </p>

      <div className="mt-8 grid items-start gap-4 lg:grid-cols-2">
        <Headlines title="Warner Beach and Toti" items={town} />
        <Headlines title="Around the South Coast" items={coast} />
      </div>
    </main>
  );
}
