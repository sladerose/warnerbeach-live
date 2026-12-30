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
                ? "border-blue-200 bg-blue-50 text-blue-700"
                : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300"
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
