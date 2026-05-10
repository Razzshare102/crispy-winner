"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { User, Campaign } from "@/lib/types";
import CampaignCard from "@/components/CampaignCard";
import { Trophy, Zap, Target, TrendingUp, ArrowRight, Bell, Star } from "lucide-react";
import { planColor, formatDate } from "@/lib/utils";

const planLabels: Record<string, string> = {
  free: "Free",
  basic: "Basic",
  pro: "Pro",
  elite: "Elite 👑",
};

const planGradients: Record<string, string> = {
  free: "from-slate-600 to-slate-700",
  basic: "from-brand-500 to-brand-700",
  pro: "from-violet-500 to-purple-700",
  elite: "from-pink-500 to-rose-700",
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [joinedIds, setJoinedIds] = useState<string[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch("/api/campaigns").then((r) => r.json()),
    ])
      .then(([userData, campaignData]) => {
        if (!userData.user) { router.push("/login"); return; }
        setUser(userData.user);
        setJoinedIds(userData.user.completedCampaigns || []);
        if (campaignData.campaigns) {
          setCampaigns(campaignData.campaigns.filter((c: Campaign) => c.status === "active").slice(0, 6));
        }
      })
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  const handleJoin = (id: string) => setJoinedIds((prev) => [...prev, id]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  const unread = user.notifications?.filter((n) => !n.read) || [];
  const stats = [
    { label: "Campaigns Joined", value: joinedIds.length, icon: Target, color: "text-brand-400", bg: "bg-brand-500/10 border-brand-500/15" },
    { label: "Active Campaigns", value: campaigns.length, icon: Zap, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/15" },
    { label: "Current Plan", value: planLabels[user.plan] || user.plan, icon: Star, color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/15" },
    { label: "Member Since", value: formatDate(user.joinedAt), icon: TrendingUp, color: "text-green-400", bg: "bg-green-500/10 border-green-500/15" },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Welcome back, <span className="gradient-text">{user.name.split(" ")[0]}</span> 👋
          </h1>
          <p className="text-white/50 text-sm mt-1">
            {campaigns.length} active campaigns available • {user.plan.toUpperCase()} plan
          </p>
        </div>
        <div className="flex items-center gap-3">
          {unread.length > 0 && (
            <Link
              href="/dashboard/notifications"
              className="relative p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-brand-500/30 transition-colors"
            >
              <Bell size={18} className="text-white/60" />
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-500 text-white text-[9px] flex items-center justify-center font-bold">
                {unread.length > 9 ? "9+" : unread.length}
              </span>
            </Link>
          )}
          <Link href="/dashboard/campaigns" className="btn-secondary py-2.5 px-4 text-sm">
            All Campaigns <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className={`rounded-2xl p-4 border ${s.bg} backdrop-blur-sm`}>
            <div className="flex items-center justify-between mb-3">
              <s.icon size={18} className={s.color} />
            </div>
            <p className="text-xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-white/45 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Profile + Plan Card */}
      <div className="grid md:grid-cols-3 gap-5">
        {/* Profile */}
        <div className="glass-card rounded-2xl p-5">
          <h2 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Profile</h2>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500/40 to-accent-500/30 border border-brand-500/20 flex items-center justify-center">
              <span className="text-xl font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <p className="text-white font-semibold">{user.name}</p>
              <p className="text-white/45 text-xs">{user.email}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-white/45">Plan</span>
              <span className={`badge ${planColor(user.plan)} capitalize`}>{user.plan}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/45">Role</span>
              <span className="text-white/70 capitalize">{user.role}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/45">Campaigns</span>
              <span className="text-white/70">{joinedIds.length} completed</span>
            </div>
          </div>
          <Link href="/dashboard/settings" className="btn-secondary w-full text-center mt-4 py-2 text-xs">
            Edit Profile
          </Link>
        </div>

        {/* Plan card */}
        <div className={`md:col-span-2 rounded-2xl p-6 bg-gradient-to-br ${planGradients[user.plan]} relative overflow-hidden`}>
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-white/70 text-sm font-medium">Current Plan</p>
                <h3 className="text-3xl font-black text-white capitalize">{user.plan}</h3>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center">
                <Trophy size={22} className="text-white" />
              </div>
            </div>
            <p className="text-white/70 text-sm mb-5">
              {user.plan === "free" && "Upgrade to access more campaigns and higher rewards."}
              {user.plan === "basic" && "You have access to social & content campaigns. Upgrade for DeFi access."}
              {user.plan === "pro" && "You have full access to all campaign types. Enjoy premium rewards!"}
              {user.plan === "elite" && "You have elite access with 2x reward multiplier and exclusive campaigns!"}
            </p>
            {user.plan !== "elite" && (
              <Link href="/dashboard/plan" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-semibold transition-colors">
                Upgrade Plan <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Recent notifications */}
      {unread.length > 0 && (
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-white/60 uppercase tracking-wider">New Notifications</h2>
            <Link href="/dashboard/notifications" className="text-xs text-brand-400 hover:text-brand-300">
              View all →
            </Link>
          </div>
          <div className="space-y-2">
            {unread.slice(0, 3).map((n) => (
              <div key={n.id} className="flex items-start gap-3 p-3 rounded-xl bg-brand-500/5 border border-brand-500/10">
                <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  n.type === "success" ? "bg-green-400" : n.type === "warning" ? "bg-yellow-400" : "bg-brand-400"
                }`} />
                <p className="text-sm text-white/70">{n.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Campaigns */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-white">Active Campaigns</h2>
            <p className="text-white/45 text-sm">Join campaigns to earn rewards</p>
          </div>
          <Link href="/dashboard/campaigns" className="btn-secondary text-sm py-2 px-4">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        {campaigns.length === 0 ? (
          <div className="glass-card rounded-2xl p-12 text-center">
            <Zap size={40} className="text-white/20 mx-auto mb-3" />
            <p className="text-white/50">No active campaigns right now. Check back soon!</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {campaigns.map((c) => (
              <CampaignCard
                key={c.id}
                campaign={c}
                userPlan={user.plan}
                isJoined={joinedIds.includes(c.id)}
                onJoin={handleJoin}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
