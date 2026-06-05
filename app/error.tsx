"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-24 text-center">
      <h1 className="text-lg font-semibold text-zinc-900">
        Couldn’t load the users
      </h1>
      <p className="mt-2 text-sm text-zinc-500">
        The directory service didn’t respond. This is usually temporary.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm hover:bg-zinc-50"
      >
        Try again
      </button>
    </main>
  );
}
