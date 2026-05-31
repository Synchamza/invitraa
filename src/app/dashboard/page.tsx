import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { LogOut, Plus, LayoutDashboard, Users, Pencil } from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email")
    .eq("id", user.id)
    .single();

  // Fetch invitations + nested RSVP count in one query
  const { data: invitations } = await supabase
    .from("invitations")
    .select("id, title, occasion, status, event_date, created_at, rsvp_responses(count)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  const firstName = profile?.full_name?.split(" ")[0] ?? "there";

  return (
    <div className="min-h-screen bg-paper">

      {/* Navbar */}
      <header className="bg-white border-b border-rose/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/">
            <Image src="/logo-trans.png" alt="Invitraa" width={130} height={40} className="h-10 w-auto" />
          </Link>
          <div className="flex items-center gap-4">
            <span className="font-body text-sm text-smoke hidden sm:block">{profile?.email}</span>
            <form action="/auth/signout" method="POST">
              <button
                type="submit"
                className="flex items-center gap-1.5 font-body text-sm text-smoke hover:text-wine transition-colors"
              >
                <LogOut size={15} />
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-10">

        {/* Greeting row */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-ink text-4xl font-light" style={{ fontFamily: "var(--font-cormorant)" }}>
              Welcome back, {firstName}
            </h1>
            <p className="font-body text-smoke text-sm mt-1">Your invitations, all in one place.</p>
          </div>
          <Link
            href="/builder/new"
            className="inline-flex items-center gap-2 bg-wine text-blush font-body text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-wine-light transition-colors"
          >
            <Plus size={16} />
            New invitation
          </Link>
        </div>

        {/* Empty state */}
        {!invitations || invitations.length === 0 ? (
          <div className="bg-white border border-rose/20 rounded-2xl p-16 text-center">
            <div className="w-16 h-16 rounded-full bg-wine/8 flex items-center justify-center mx-auto mb-4">
              <LayoutDashboard size={24} className="text-wine" />
            </div>
            <h2 className="text-ink text-2xl font-light mb-2" style={{ fontFamily: "var(--font-cormorant)" }}>
              No invitations yet
            </h2>
            <p className="font-body text-smoke text-sm mb-6 max-w-xs mx-auto">
              Create your first invitation and start collecting RSVPs in minutes.
            </p>
            <Link
              href="/builder/new"
              className="inline-flex items-center gap-2 bg-wine text-blush font-body text-sm font-semibold px-6 py-3 rounded-full hover:bg-wine-light transition-colors"
            >
              <Plus size={16} />
              Create your first invitation
            </Link>
          </div>

        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {invitations.map((inv) => {
              // Supabase returns rsvp_responses as [{ count: N }]
              const rsvpCount =
                Array.isArray(inv.rsvp_responses) && inv.rsvp_responses.length > 0
                  ? (inv.rsvp_responses[0] as { count: number }).count
                  : 0;

              return (
                <div
                  key={inv.id}
                  className="bg-white border border-rose/20 rounded-2xl p-6 hover:border-rose/40 hover:shadow-md transition-all flex flex-col gap-4"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between">
                    <span
                      className={`font-body text-xs px-2.5 py-1 rounded-full font-medium ${
                        inv.status === "published"
                          ? "bg-green-50 text-green-700"
                          : "bg-rose/10 text-rose-deep"
                      }`}
                    >
                      {inv.status}
                    </span>
                    <span className="font-body text-xs text-smoke/50 capitalize">{inv.occasion}</span>
                  </div>

                  {/* Title + date */}
                  <div>
                    <h3
                      className="text-ink text-xl font-medium leading-tight"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {inv.title}
                    </h3>
                    {inv.event_date && (
                      <p className="font-body text-xs text-smoke/60 mt-1">
                        {new Date(inv.event_date).toLocaleDateString("en-GB", {
                          day: "numeric", month: "long", year: "numeric",
                        })}
                      </p>
                    )}
                  </div>

                  {/* RSVP count */}
                  <div className="flex items-center gap-1.5">
                    <Users size={13} className="text-rose-deep" />
                    <span className="font-body text-sm font-medium text-ink">{rsvpCount}</span>
                    <span className="font-body text-xs text-smoke/50">
                      {rsvpCount === 1 ? "response" : "responses"}
                    </span>
                  </div>

                  {/* Action buttons */}
                  <div className="flex items-center gap-2 pt-1 border-t border-rose/10">
                    <Link
                      href={`/builder/${inv.id}`}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 font-body text-xs font-medium text-smoke hover:text-wine border border-rose/20 hover:border-wine/30 rounded-lg py-2 transition-colors"
                    >
                      <Pencil size={12} />
                      Edit
                    </Link>
                    <Link
                      href={`/dashboard/responses/${inv.id}`}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 font-body text-xs font-medium rounded-lg py-2 transition-colors ${
                        rsvpCount > 0
                          ? "bg-wine/8 text-wine hover:bg-wine/14 border border-wine/20"
                          : "text-smoke/40 border border-rose/10 cursor-default"
                      }`}
                    >
                      <Users size={12} />
                      Responses
                      {rsvpCount > 0 && (
                        <span className="ml-0.5 bg-wine text-blush text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                          {rsvpCount}
                        </span>
                      )}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
