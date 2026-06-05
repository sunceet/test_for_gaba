import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUser } from "../../lib/api";
import RoleBadge from "../../components/RoleBadge";

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-zinc-400">{label}</dt>
      <dd className="mt-0.5 text-sm text-zinc-800">{value || "—"}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-semibold text-zinc-900">{title}</h2>
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</dl>
    </section>
  );
}

export default async function UserDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const user = await getUser(id);
  if (!user) notFound();

  const a = user.address;

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-10">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-800"
      >
        ← Back to users
      </Link>

      <div className="mb-6 flex items-center gap-5 rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
        <Image
          src={user.image}
          alt=""
          width={72}
          height={72}
          className="rounded-full bg-zinc-100"
        />
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold text-zinc-900">
              {user.firstName} {user.lastName}
            </h1>
            <RoleBadge role={user.role} />
          </div>
          <p className="text-sm text-zinc-500">
            @{user.username} · {user.company.title} at {user.company.name}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Section title="Contact">
          <Field label="Email" value={user.email} />
          <Field label="Phone" value={user.phone} />
          <Field label="Username" value={user.username} />
          <Field label="Gender" value={<span className="capitalize">{user.gender}</span>} />
        </Section>

        <Section title="Personal">
          <Field label="Age" value={user.age} />
          <Field label="Birth date" value={user.birthDate} />
          <Field label="Blood group" value={user.bloodGroup} />
          <Field label="Eye color" value={user.eyeColor} />
        </Section>

        <Section title="Company">
          <Field label="Company" value={user.company.name} />
          <Field label="Title" value={user.company.title} />
          <Field label="Department" value={user.company.department} />
        </Section>

        <Section title="Address">
          <Field label="Street" value={a.address} />
          <Field label="City" value={`${a.city}, ${a.state}`} />
          <Field label="Postal code" value={a.postalCode} />
          <Field label="Country" value={a.country} />
        </Section>
      </div>
    </main>
  );
}
