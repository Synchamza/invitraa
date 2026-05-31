"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Users, FileText,
  LogOut, ShieldCheck, BarChart2, MessageSquare,
} from "lucide-react";

const NAV = [
  { href: "/admin/dashboard",   label: "Overview",    icon: LayoutDashboard },
  { href: "/admin/analytics",   label: "Analytics",   icon: BarChart2       },
  { href: "/admin/users",       label: "Users",       icon: Users           },
  { href: "/admin/invitations", label: "Invitations", icon: FileText        },
  { href: "/admin/rsvps",       label: "RSVPs",       icon: MessageSquare   },
];

export default function AdminSidebar({ userEmail }: { userEmail: string }) {
  const pathname = usePathname();

  return (
    <aside className="w-56 flex-shrink-0 bg-white border-r border-rose/20 flex flex-col min-h-screen sticky top-0 h-screen overflow-y-auto">

      {/* Logo + badge */}
      <div className="px-5 py-5 border-b border-rose/10">
        <Link href="/admin/dashboard">
          <Image src="/logo-trans.png" alt="Invitraa" width={100} height={30} className="h-7 w-auto mb-2.5" />
        </Link>
        <div className="inline-flex items-center gap-1.5 bg-wine/8 text-wine rounded-full px-2.5 py-1">
          <ShieldCheck size={11} />
          <span className="font-body text-[10px] font-bold tracking-wide">ADMIN</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl font-body text-sm transition-all ${
                active
                  ? "bg-wine/8 text-wine font-medium"
                  : "text-smoke/70 hover:text-smoke hover:bg-paper"
              }`}
            >
              <Icon size={15} />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Divider + back to site */}
      <div className="px-4 pb-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-body text-xs text-smoke/50 hover:text-wine transition-colors py-2"
        >
          ← Back to app
        </Link>
      </div>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-rose/10">
        <p className="font-body text-xs text-smoke/40 truncate mb-3">{userEmail}</p>
        <form action="/auth/signout" method="POST">
          <button
            type="submit"
            className="flex items-center gap-1.5 font-body text-xs text-smoke/50 hover:text-wine transition-colors"
          >
            <LogOut size={13} />
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
