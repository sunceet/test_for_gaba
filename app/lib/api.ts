const BASE = "https://dummyjson.com";

export type User = {
  id: number;
  firstName: string;
  lastName: string;
  maidenName?: string;
  age: number;
  gender: "male" | "female";
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  image: string;
  bloodGroup?: string;
  height?: number;
  weight?: number;
  eyeColor?: string;
  role: "admin" | "moderator" | "user";
  company: {
    name: string;
    title: string;
    department: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    stateCode: string;
    postalCode: string;
    country: string;
  };
};

export type UsersResponse = {
  users: User[];
  total: number;
  skip: number;
  limit: number;
};

const LIST_FIELDS = [
  "firstName",
  "lastName",
  "age",
  "gender",
  "email",
  "phone",
  "image",
  "role",
  "company",
  "address",
].join(",");

export type SortField = "firstName" | "lastName" | "age" | "email";

export type UsersQuery = {
  search?: string;
  filterKey?: "gender" | "role";
  filterValue?: string;
  sortBy?: SortField;
  order?: "asc" | "desc";
  limit: number;
  skip: number;
};

export async function getUsers(q: UsersQuery): Promise<UsersResponse> {
  const params = new URLSearchParams({
    limit: String(q.limit),
    skip: String(q.skip),
    select: LIST_FIELDS,
  });
  if (q.sortBy) {
    params.set("sortBy", q.sortBy);
    params.set("order", q.order ?? "asc");
  }

  let path = "/users";
  if (q.search) {
    path = "/users/search";
    params.set("q", q.search);
  } else if (q.filterKey && q.filterValue) {
    path = "/users/filter";
    params.set("key", q.filterKey);
    params.set("value", q.filterValue);
  }

  const res = await fetch(`${BASE}${path}?${params}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Failed to load users (${res.status})`);
  return res.json();
}

export async function getUser(id: number | string): Promise<User | null> {
  const res = await fetch(`${BASE}/users/${id}`, {
    next: { revalidate: 3600 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Failed to load user ${id} (${res.status})`);
  return res.json();
}
