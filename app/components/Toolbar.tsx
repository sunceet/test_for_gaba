"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const FILTERS = [
  {
    group: "Gender",
    options: [
      { label: "Male", value: "gender:male" },
      { label: "Female", value: "gender:female" },
    ],
  },
  {
    group: "Role",
    options: [
      { label: "Admins", value: "role:admin" },
      { label: "Moderators", value: "role:moderator" },
      { label: "Users", value: "role:user" },
    ],
  },
];

const SORTS = [
  { label: "Name", value: "firstName" },
  { label: "Last name", value: "lastName" },
  { label: "Age", value: "age" },
  { label: "Email", value: "email" },
];

export default function Toolbar() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [query, setQuery] = useState(params.get("q") ?? "");

  const filter = params.get("filter") ?? "";
  const sort = params.get("sort") ?? "";
  const order = params.get("order") ?? "asc";
  const hasActive = Boolean(params.get("q") || filter || sort);

  function apply(changes: Record<string, string | null>) {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    next.delete("page");
    router.replace(`${pathname}?${next}`);
  }

  useEffect(() => {
    const current = params.get("q") ?? "";
    if (query === current) return;
    const t = setTimeout(() => apply({ q: query || null, filter: null }), 350);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative grow min-w-56">
        <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-zinc-400">
          ⌕
        </span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, email, username…"
          className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100"
        />
      </div>

      <select
        value={filter}
        onChange={(e) => apply({ filter: e.target.value || null, q: null })}
        className="rounded-lg border border-zinc-200 bg-white py-2 px-3 text-sm outline-none focus:border-zinc-400"
        title="Filter (clears the search — the API can't do both at once)"
      >
        <option value="">All users</option>
        {FILTERS.map((g) => (
          <optgroup key={g.group} label={g.group}>
            {g.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      <select
        value={sort}
        onChange={(e) => apply({ sort: e.target.value || null })}
        className="rounded-lg border border-zinc-200 bg-white py-2 px-3 text-sm outline-none focus:border-zinc-400"
      >
        <option value="">Sort by…</option>
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>

      <button
        type="button"
        disabled={!sort}
        onClick={() => apply({ order: order === "asc" ? "desc" : "asc" })}
        className="rounded-lg border border-zinc-200 bg-white py-2 px-3 text-sm text-zinc-600 hover:bg-zinc-50 disabled:opacity-40"
        title="Toggle sort direction"
      >
        {order === "asc" ? "↑ Asc" : "↓ Desc"}
      </button>

      {hasActive && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            router.replace(pathname);
          }}
          className="rounded-lg py-2 px-3 text-sm text-zinc-500 hover:text-zinc-800"
        >
          Reset
        </button>
      )}
    </div>
  );
}
