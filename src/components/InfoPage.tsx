export interface InfoItem {
  name: string;
  value?: string;
  href?: string;
  note?: string;
}

export interface InfoGroup {
  title: string;
  warning?: string;
  items: InfoItem[];
  source: { label: string; href: string };
}

const tel = (number: string) => `tel:${number.replace(/\s/g, "")}`;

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
    <main className="flex-1 bg-zinc-50 px-4 py-8 sm:px-8 sm:py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">{title}</h1>
      <p className="mt-1 text-zinc-600">{intro}</p>

      <div className="mt-8 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((group) => (
          <section key={group.title} className="rounded-xl border border-zinc-200 bg-white p-4">
            <h2 className="font-semibold text-zinc-900">{group.title}</h2>
            {group.warning && (
              <p className="mt-2 rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-800">
                {group.warning}
              </p>
            )}
            <ul className="mt-2 divide-y divide-zinc-100">
              {group.items.map((item) => {
                // A value with no link of its own is a phone number.
                const href = item.href ?? (item.value ? tel(item.value) : undefined);
                const external = href?.startsWith("http");
                const body = (
                  <>
                    <span className="text-sm text-zinc-600">
                      {item.name}
                      {item.note && <span className="block text-xs text-zinc-500">{item.note}</span>}
                    </span>
                    {href && (
                      <span className="shrink-0 text-right font-semibold text-blue-700">
                        {item.value ?? "Visit"}
                      </span>
                    )}
                  </>
                );
                const row = "flex min-h-14 items-center justify-between gap-3 py-2";
                return (
                  <li key={item.name}>
                    {href ? (
                      <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noreferrer" : undefined}
                        className={`${row} hover:text-blue-700`}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className={row}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
            <p className="mt-2 text-xs text-zinc-500">
              Source:{" "}
              <a href={group.source.href} target="_blank" rel="noreferrer" className="underline">
                {group.source.label}
              </a>
              , checked 30 December 2026.
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}
