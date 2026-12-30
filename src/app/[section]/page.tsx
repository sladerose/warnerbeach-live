import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PLANNED_SECTIONS } from "@/lib/town";

export const dynamicParams = false;

export function generateStaticParams() {
  return PLANNED_SECTIONS.filter((s) => !s.published).map((s) => ({ section: s.slug }));
}

function findSection(slug: string) {
  return PLANNED_SECTIONS.find((s) => s.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/[section]">): Promise<Metadata> {
  const section = findSection((await params).section);
  return { title: section ? `${section.title} | Warner Beach` : "Warner Beach" };
}

export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const section = findSection((await params).section);
  if (!section) notFound();

  return (
    <main className="flex-1 bg-zinc-50 px-4 py-8 sm:px-8 sm:py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">{section.title}</h1>
      <p className="mt-1 text-zinc-600">{section.summary}</p>
      <p className="mt-6 rounded-xl border border-dashed border-zinc-300 bg-white p-6 text-sm text-zinc-600">
        This information is coming soon.
      </p>
    </main>
  );
}
