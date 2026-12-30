"use client";

import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import { MapPin, CheckCircle, Spinner } from "@phosphor-icons/react";
import { CATEGORY_META, type Report } from "@/lib/types";
import { getOwnedReportToken } from "@/lib/ownedReports";

export function ReportCard({
  report,
  active,
  onSelect,
}: {
  report: Report;
  active: boolean;
  onSelect: () => void;
}) {
  const meta = CATEGORY_META[report.category];
  const [resolving, setResolving] = useState(false);
  const [resolveError, setResolveError] = useState<string | null>(null);
  const [ownedToken, setOwnedToken] = useState<string | null>(null);

  useEffect(() => {
    // Reading localStorage must stay in an effect: this component is
    // server-rendered first, and localStorage doesn't exist there.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOwnedToken(getOwnedReportToken(report.id));
  }, [report.id]);

  const canResolve = report.status === "active" && ownedToken !== null;

  async function markResolved(e: React.MouseEvent) {
    e.stopPropagation();
    const token = ownedToken;
    if (!token || resolving) return;
    setResolving(true);
    setResolveError(null);
    const res = await fetch(`/api/reports/${report.id}/resolve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    }).catch(() => null);
    setResolving(false);
    if (!res || !res.ok) {
      setResolveError("Could not mark resolved. Try again.");
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`w-full rounded-2xl border p-4 text-left transition-colors ${
        active
          ? "border-ocean bg-ocean-tint"
          : "border-line bg-white hover:border-ocean/40"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${meta.badge}`}
          >
            {meta.label}
          </span>
          {report.status === "resolved" && (
            <span className="flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">
              <CheckCircle weight="fill" className="size-3.5" />
              Resolved
            </span>
          )}
        </div>
        <time className="shrink-0 text-xs text-muted">
          {formatDistanceToNow(new Date(report.occurred_at), { addSuffix: true })}
        </time>
      </div>

      <h3 className="mt-2 text-base font-semibold text-ink">
        {report.title}
      </h3>

      {report.description && (
        <p className="mt-1 line-clamp-2 text-sm text-muted">
          {report.description}
        </p>
      )}

      <div className="mt-3 flex items-center justify-between gap-2">
        {report.location_text ? (
          <div className="flex min-w-0 items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4 shrink-0" />
            <span className="truncate">{report.location_text}</span>
          </div>
        ) : (
          <span />
        )}

        {canResolve && (
          <button
            type="button"
            onClick={markResolved}
            disabled={resolving}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-xs font-medium text-muted hover:border-emerald-300 hover:text-emerald-700 disabled:opacity-60"
          >
            {resolving ? (
              <Spinner className="size-3.5 animate-spin" />
            ) : (
              <CheckCircle className="size-3.5" />
            )}
            Mark resolved
          </button>
        )}
      </div>

      {resolveError && (
        <p className="mt-1.5 text-right text-xs text-rose-600">{resolveError}</p>
      )}
    </div>
  );
}
