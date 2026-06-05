"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  page: number;
  pageSize: number;
  total: number;
};

const SIZES = [12, 24, 48];

export default function Pagination({ page, pageSize, total }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  function go(changes: Record<string, string | null>) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    router.replace(`${pathname}?${next}`);
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-zinc-600">
      <div>
        {total > 0 ? (
          <>
            Showing <span className="font-medium text-zinc-900">{from}–{to}</span> of{" "}
            <span className="font-medium text-zinc-900">{total}</span>
          </>
        ) : (
          "No users match this query"
        )}
      </div>

      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2">
          <span className="text-zinc-400">Per page</span>
          <select
            value={pageSize}
            onChange={(e) => go({ size: e.target.value, page: null })}
            className="rounded-md border border-zinc-200 bg-white py-1 px-2"
          >
            {SIZES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>

        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => go({ page: String(page - 1) })}
            className="rounded-md border border-zinc-200 bg-white py-1 px-3 hover:bg-zinc-50 disabled:opacity-40"
          >
            Prev
          </button>
          <span className="px-2 tabular-nums">
            {page} / {pages}
          </span>
          <button
            type="button"
            disabled={page >= pages}
            onClick={() => go({ page: String(page + 1) })}
            className="rounded-md border border-zinc-200 bg-white py-1 px-3 hover:bg-zinc-50 disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
