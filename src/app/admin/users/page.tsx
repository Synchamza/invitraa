import { createAdminClient } from "@/lib/supabase/admin";
import AdminSearchTable from "@/components/admin/AdminSearchTable";

export default async function AdminUsersPage() {
  const db = createAdminClient();

  // Fetch all profiles + invitation count per user
  const { data: users } = await db
    .from("profiles")
    .select("id, full_name, email, created_at, invitations(count)")
    .order("created_at", { ascending: false });

  const rows = (users ?? []).map((u) => ({
    id: u.id,
    name: u.full_name ?? "—",
    email: u.email ?? "—",
    invitations:
      Array.isArray(u.invitations) && u.invitations.length > 0
        ? (u.invitations[0] as { count: number }).count
        : 0,
    joined: u.created_at,
  }));

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-ink text-3xl font-light" style={{ fontFamily: "var(--font-cormorant)" }}>
            Users
          </h1>
          <p className="font-body text-sm text-smoke/50 mt-1">
            {rows.length} registered {rows.length === 1 ? "user" : "users"}
          </p>
        </div>
      </div>

      <AdminSearchTable type="users" rows={rows} />
    </div>
  );
}
