"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { User } from "@/lib/types";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user) {
          router.push("/login");
          return;
        }
        // Redirect admin to admin panel
        if (d.user.role === "admin" && !pathname.startsWith("/admin")) {
          router.push("/admin");
          return;
        }
        setUser(d.user);
      })
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router, pathname]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
          <p className="text-white/40 text-sm">Loading…</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  const unread = user.notifications?.filter((n) => !n.read).length || 0;

  return (
    <div className="flex min-h-screen bg-surface-900">
      <Sidebar
        role={user.role}
        userName={user.name}
        userPlan={user.plan}
        unreadCount={unread}
      />
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
