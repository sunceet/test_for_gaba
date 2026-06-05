import Link from "next/link";

export default function UserNotFound() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-24 text-center">
      <h1 className="text-lg font-semibold text-zinc-900">User not found</h1>
      <p className="mt-2 text-sm text-zinc-500">
        There’s nobody with that id in the directory.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm text-zinc-600 underline hover:text-zinc-900"
      >
        Back to users
      </Link>
    </main>
  );
}
