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
  also?: { label: string; href: string }[];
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
    <main className="flex-1 bg-sand px-4 py-8 sm:px-8 sm:py-12">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">{title}</h1>
      <p className="mt-1 text-muted">{intro}</p>

      <div className="mt-8 grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((group) => (
          <section key={group.title} className="rounded-2xl border border-line bg-white p-4">
            <h2 className="font-semibold text-ink">{group.title}</h2>
            {group.warning && (
              <p className="mt-2 rounded-lg bg-amber-100 px-3 py-2 text-sm text-amber-800">
                {group.warning}
              </p>
            )}
            <ul className="mt-2 divide-y divide-line">
              {group.items.map((item) => {
                // A value with no link of its own is a phone number.
                const href = item.href ?? (item.value ? tel(item.value) : undefined);
                const external = href?.startsWith("http");
                const body = (
                  <>
                    <span className="text-sm text-muted">
                      {item.name}
                      {item.note && <span className="block text-xs text-muted">{item.note}</span>}
                    </span>
                    {href && (
                      <span className="shrink-0 text-right font-semibold text-ocean">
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
                        className={`${row} hover:text-ocean`}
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
            <p className="mt-2 text-xs text-muted">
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
