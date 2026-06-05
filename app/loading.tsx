export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8 h-8 w-32 animate-pulse rounded bg-zinc-200" />
      <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="mb-4 h-10 w-full animate-pulse rounded bg-zinc-100" />
        <div className="space-y-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-9 w-9 animate-pulse rounded-full bg-zinc-100" />
              <div className="h-4 flex-1 animate-pulse rounded bg-zinc-100" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
