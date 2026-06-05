import Image from "next/image";
import Link from "next/link";
import { getUsers, type SortField, type UsersQuery } from "./lib/api";
import RoleBadge from "./components/RoleBadge";
import Toolbar from "./components/Toolbar";
import Pagination from "./components/Pagination";

const DEFAULT_SIZE = 12;
const SORT_FIELDS = ["firstName", "lastName", "age", "email"];

type SearchParams = {
  q?: string;
  filter?: string;
  sort?: string;
  order?: string;
  page?: string;
  size?: string;
};

function buildQuery(
  sp: SearchParams,
): UsersQuery & { page: number; pageSize: number } {
  const page = Math.max(1, Number(sp.page) || 1);
  const pageSize = Number(sp.size) || DEFAULT_SIZE;

  const [filterKey, filterValue] = (sp.filter ?? "").split(":");
  const sortBy = SORT_FIELDS.includes(sp.sort ?? "")
    ? (sp.sort as SortField)
    : undefined;

  return {
    search: sp.q?.trim() || undefined,
    filterKey:
      filterKey === "gender" || filterKey === "role" ? filterKey : undefined,
    filterValue: filterValue || undefined,
    sortBy,
    order: sp.order === "desc" ? "desc" : "asc",
    limit: pageSize,
    skip: (page - 1) * pageSize,
    page,
    pageSize,
  };
}

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;
  const query = buildQuery(sp);
  const { users, total } = await getUsers(query);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-10">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Users
        </h1>
        <p className="mt-1 text-sm text-zinc-500">
          {total} {total === 1 ? "person" : "people"} in the directory · data
          from dummyjson.com
        </p>
      </header>

      <div className="rounded-xl border border-zinc-200 bg-white shadow-sm">
        <div className="border-b border-zinc-100 p-4">
          <Toolbar />
        </div>

        {users.length === 0 ? (
          <p className="p-12 text-center text-sm text-zinc-500">
            Nobody matches that. Try a different search or reset the filters.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wide text-zinc-400">
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Contact</th>
                  <th className="px-4 py-3 font-medium">Company</th>
                  <th className="px-4 py-3 font-medium">Location</th>
                  <th className="px-4 py-3 font-medium">Age</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {users.map((u) => (
                  <tr key={u.id} className="group hover:bg-zinc-50">
                    <td className="px-4 py-3">
                      <Link
                        href={`/users/${u.id}`}
                        className="flex items-center gap-3"
                      >
                        <Image
                          src={u.image}
                          alt=""
                          width={36}
                          height={36}
                          className="rounded-full bg-zinc-100"
                        />
                        <div>
                          <div className="font-medium text-zinc-900 group-hover:underline">
                            {u.firstName} {u.lastName}
                          </div>
                          <div className="text-zinc-500">{u.email}</div>
                        </div>
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-zinc-600 tabular-nums">
                      {u.phone}
                    </td>
                    <td className="px-4 py-3 text-zinc-600">
                      <div className="text-zinc-900">{u.company.title}</div>
                      <div className="text-zinc-500">{u.company.name}</div>
                    </td>
                    <td className="px-4 py-3 text-zinc-600">
                      {u.address.city}, {u.address.stateCode}
                    </td>
                    <td className="px-4 py-3 text-zinc-600 tabular-nums">
                      {u.age}
                    </td>
                    <td className="px-4 py-3">
                      <RoleBadge role={u.role} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-zinc-100 p-4">
          <Pagination
            page={query.page}
            pageSize={query.pageSize}
            total={total}
          />
        </div>
      </div>
    </main>
  );
}
