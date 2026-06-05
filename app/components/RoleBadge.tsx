const STYLES: Record<string, string> = {
  admin: "bg-violet-100 text-violet-700",
  moderator: "bg-amber-100 text-amber-700",
  user: "bg-zinc-100 text-zinc-600",
};

export default function RoleBadge({ role }: { role: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium capitalize ${
        STYLES[role] ?? STYLES.user
      }`}
    >
      {role}
    </span>
  );
}
