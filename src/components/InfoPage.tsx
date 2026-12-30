import {
  ArrowSquareOut,
  EnvelopeSimple,
  Phone,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";

export interface InfoItem {
  name: string;
  // A phone number, or the label of an email link.
  value?: string;
  href?: string;
  note?: string;
  // The number takes WhatsApp messages, not calls.
  whatsapp?: boolean;
}

export interface InfoGroup {
  title: string;
  warning?: string;
  items: InfoItem[];
  source: { label: string; href: string };
  also?: { label: string; href: string }[];
}

const BUTTON =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-base font-bold tabular-nums transition-colors";
const SOLID = `${BUTTON} bg-ocean text-white hover:bg-ocean-deep`;
const WHATSAPP = `${BUTTON} bg-emerald-800 text-white hover:bg-emerald-900`;
const OUTLINE = `${BUTTON} border-2 border-ocean text-ocean hover:bg-ocean-tint`;

// Every way to act on a listing, as a button that says what it does.
function Actions({ item }: { item: InfoItem }) {
  const phone = item.value && /^[\d ]+$/.test(item.value) ? item.value : undefined;
  const digits = phone?.replace(/\s/g, "");
  const email = item.href?.startsWith("mailto:");

  if (!phone && !item.href) return null;

  return (
    <span className="flex flex-wrap gap-2">
      {phone &&
        (item.whatsapp ? (
          <a
            // South African numbers: the leading 0 becomes country code 27.
            href={`https://wa.me/27${digits!.slice(1)}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp ${item.name}, ${phone}`}
            className={WHATSAPP}
          >
            <WhatsappLogo weight="fill" className="size-5" />
            {phone}
          </a>
        ) : (
          <a href={`tel:${digits}`} aria-label={`Call ${item.name}, ${phone}`} className={SOLID}>
            <Phone weight="fill" className="size-5" />
            {phone}
          </a>
        ))}
      {item.href &&
        (email ? (
          <a href={item.href} aria-label={`Email ${item.name}`} className={OUTLINE}>
            <EnvelopeSimple weight="bold" className="size-5" />
            Email
          </a>
        ) : (
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Website for ${item.name}`}
            className={OUTLINE}
          >
            <ArrowSquareOut weight="bold" className="size-5" />
            Website
          </a>
        ))}
    </span>
  );
}

export function InfoPage({
  title,
  intro,
  groups,
}: {
  title: string;
  intro: string;
  groups: InfoGroup[];
}) {
  return (
    <main className="flex-1 bg-sand px-4 py-8 sm:px-8 sm:py-12">
      <h1 className="text-4xl font-bold tracking-tight text-ink">{title}</h1>
      <p className="mt-1 text-muted">{intro}</p>

      {/* Cards flow down the columns, so there are no gaps and each list reads downwards. */}
      <div className="mt-8 columns-1 gap-4 md:columns-2 2xl:columns-3">
        {groups.map((group) => (
          <section
            key={group.title}
            className="mb-4 break-inside-avoid overflow-hidden rounded-3xl border border-line bg-white shadow-sm"
          >
            <h2 className="bg-ink px-5 py-3 text-xl font-bold text-white">{group.title}</h2>
            {group.warning && (
              <p className="bg-amber-100 px-5 py-2 text-sm font-semibold text-amber-900">
                {group.warning}
              </p>
            )}
            <ul className="divide-y-2 divide-line px-5">
              {group.items.map((item) => (
                <li key={item.name} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4">
                  <span className="min-w-0 flex-1 basis-48">
                    <span className="block text-lg font-bold leading-snug text-ink">{item.name}</span>
                    {item.note && <span className="block text-sm text-muted">{item.note}</span>}
                  </span>
                  <Actions item={item} />
                </li>
              ))}
            </ul>
            <p className="border-t border-line bg-sand px-5 py-2 text-xs text-muted">
              Source:{" "}
              <a href={group.source.href} target="_blank" rel="noreferrer" className="underline">
                {group.source.label}
              </a>
              {group.also?.map((other) => (
                <span key={other.href}>
                  ,{" "}
                  <a href={other.href} target="_blank" rel="noreferrer" className="underline">
                    {other.label}
                  </a>
                </span>
              ))}
              , checked 30 December 2026.
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
