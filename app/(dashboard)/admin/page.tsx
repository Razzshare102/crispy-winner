"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Users, Megaphone, Trophy, TrendingUp, ArrowRight, Plus, Eye } from "lucide-react";

interface Stats {
  totalUsers: number;
  totalCampaigns: number;
  activeCampaigns: number;
  totalParticipants: number;
}

interface RecentUser {
  id: string;
  name: string;
  email: string;
  plan: string;
  joinedAt: string;
}

interface Campaign {
  id: string;
  title: string;
  status: string;
  participants: number;
  reward: string;
  type: string;
}

const planColors: Record<string, string> = {
  free: "badge-purple",
  basic: "badge-green",
  pro: "badge-yellow",
  elite: "badge-pink",
};

export default function AdminOverviewPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<Stats>({ totalUsers: 0, totalCampaigns: 0, activeCampaigns: 0, totalParticipants: 0 });
  const [recentUsers, setRecentUsers] = useState<RecentUser[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch("/api/admin/users").then((r) => r.json()),
      fetch("/api/campaigns").then((r) => r.json()),
    ])
      .then(([me, users, camps]) => {
        if (!me.user || me.user.role !== "admin") { router.push("/login"); return; }

        const userList = users.users || [];
        const campList = camps.campaigns || [];

        setRecentUsers(userList.slice(-5).reverse());
        setCampaigns(campList.slice(0, 5));
        setStats({
          totalUsers: userList.length,
          totalCampaigns: campList.length,
          activeCampaigns: campList.filter((c: Campaign) => c.status === "active").length,
          totalParticipants: campList.reduce((a: number, c: Campaign) => a + (c.participants || 0), 0),
        });
      })
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  const statCards = [
    { label: "Total Users", value: stats.totalUsers, icon: Users, color: "text-brand-400", bg: "bg-brand-500/10 border-brand-500/15", href: "/admin/users" },
    { label: "Total Campaigns", value: stats.totalCampaigns, icon: Megaphone, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/15", href: "/admin/campaigns" },
    { label: "Active Campaigns", value: stats.activeCampaigns, icon: TrendingUp, color: "text-green-400", bg: "bg-green-500/10 border-green-500/15", href: "/admin/campaigns" },
    { label: "Total Participants", value: stats.totalParticipants.toLocaleString(), icon: Trophy, color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/15", href: "/admin/campaigns" },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Admin Overview</h1>
          <p className="text-white/50 text-sm mt-1">Manage campaigns, users, and platform settings</p>
        </div>
        <Link href="/admin/campaigns" className="btn-primary py-2.5 px-4 text-sm flex items-center gap-2">
          <Plus size={15} />
          New Campaign
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((s) => (
          <Link key={s.label} href={s.href} className={`rounded-2xl p-5 border ${s.bg} backdrop-blur-sm hover:-translate-y-0.5 transition-all duration-200`}>
            <div className="flex items-center justify-between mb-3">
              <s.icon size={20} className={s.color} />
              <ArrowRight size={14} className="text-white/20" />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-white/45 mt-0.5">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Recent Users</h2>
            <Link href="/admin/users" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
              View all <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-2">
            {recentUsers.length === 0 ? (
              <p className="text-white/40 text-sm text-center py-4">No users yet</p>
            ) : (
              recentUsers.map((u) => (
                <div key={u.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500/30 to-accent-500/20 flex items-center justify-center shrink-0">
                    <span className="text-xs font-bold text-white">{u.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">{u.name}</p>
                    <p className="text-xs text-white/40 truncate">{u.email}</p>
                  </div>
                  <span className={`badge ${planColors[u.plan] || "badge-purple"} capitalize text-[10px]`}>{u.plan}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Campaigns */}
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Campaigns</h2>
            <Link href="/admin/campaigns" className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
              Manage <ArrowRight size={12} />
            </Link>
          </div>
          <div className="space-y-2">
            {campaigns.map((c) => (
              <div key={c.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                <div className={`w-2 h-8 rounded-full ${c.status === "active" ? "bg-green-400" : c.status === "paused" ? "bg-yellow-400" : "bg-red-400"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{c.title}</p>
                  <p className="text-xs text-white/40">{c.participants?.toLocaleString()} participants • {c.reward}</p>
                </div>
                <Link href={`/admin/campaigns`} className="p-1.5 rounded-lg text-white/30 hover:text-white/60 hover:bg-white/5 transition-colors">
                  <Eye size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="glass-card rounded-2xl p-5">
        <h2 className="text-white font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Create Campaign", href: "/admin/campaigns", icon: Plus, color: "from-brand-500 to-brand-600" },
            { label: "Manage Users", href: "/admin/users", icon: Users, color: "from-violet-500 to-purple-600" },
            { label: "Assign Plans", href: "/admin/plans", icon: Trophy, color: "from-pink-500 to-rose-600" },
            { label: "View Reports", href: "/admin/users", icon: TrendingUp, color: "from-green-500 to-emerald-600" },
          ].map((a) => (
            <Link
              key={a.label}
              href={a.href}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-brand-500/25 hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center`}>
                <a.icon size={18} className="text-white" />
              </div>
              <span className="text-xs font-medium text-white/65 text-center">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
