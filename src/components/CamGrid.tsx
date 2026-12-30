"use client";

import { useState } from "react";

const COLUMNS = {
  2: "md:grid-cols-2",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

export function CamGrid({ children }: { children: React.ReactNode }) {
  const [columns, setColumns] = useState<2 | 4>(2);

  return (
    <>
      <div role="group" aria-label="Cameras per row" className="mt-6 hidden gap-2 md:flex">
        {([2, 4] as const).map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setColumns(n)}
            aria-pressed={columns === n}
            className={`min-h-11 rounded-full border px-4 text-sm font-medium ${
              columns === n
                ? "border-ocean/40 bg-ocean-tint text-ocean"
                : "border-line bg-white text-muted hover:border-ocean/40"
            }`}
          >
            {n} across
          </button>
        ))}
      </div>
      <ul className={`mt-4 grid gap-4 ${COLUMNS[columns]}`}>{children}</ul>
    </>
  );
}
