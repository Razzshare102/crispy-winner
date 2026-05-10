"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Campaign, User } from "@/lib/types";
import CampaignCard from "@/components/CampaignCard";
import { Search, Filter, Zap } from "lucide-react";

const TYPES = ["all", "social", "referral", "content", "defi"] as const;
const PLANS_FILTER = ["all", "free", "basic", "pro", "elite"] as const;

export default function CampaignsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [filtered, setFiltered] = useState<Campaign[]>([]);
  const [joinedIds, setJoinedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState<string>("all");
  const [planFilter, setPlanFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch("/api/campaigns").then((r) => r.json()),
    ])
      .then(([u, c]) => {
        if (!u.user) { router.push("/login"); return; }
        setUser(u.user);
        setJoinedIds(u.user.completedCampaigns || []);
        const active = (c.campaigns || []).filter((x: Campaign) => x.status === "active");
        setCampaigns(active);
        setFiltered(active);
      })
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  useEffect(() => {
    let result = [...campaigns];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
      );
    }
    if (type !== "all") result = result.filter((c) => c.type === type);
    if (planFilter !== "all") result = result.filter((c) => c.requiredPlan === planFilter);
    setFiltered(result);
  }, [search, type, planFilter, campaigns]);

  const handleJoin = (id: string) => setJoinedIds((prev) => [...prev, id]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">All Campaigns</h1>
        <p className="text-white/50 text-sm mt-1">{filtered.length} active campaigns available</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search campaigns…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-dark pl-10 w-full"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-white/40 shrink-0" />
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="input-dark py-2.5 text-sm cursor-pointer"
          >
            {TYPES.map((t) => (
              <option key={t} value={t} className="bg-surface-800">
                {t === "all" ? "All Types" : t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
          <select
            value={planFilter}
            onChange={(e) => setPlanFilter(e.target.value)}
            className="input-dark py-2.5 text-sm cursor-pointer"
          >
            {PLANS_FILTER.map((p) => (
              <option key={p} value={p} className="bg-surface-800">
                {p === "all" ? "All Plans" : p.charAt(0).toUpperCase() + p.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Type pills */}
      <div className="flex flex-wrap gap-2">
        {TYPES.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150 ${
              type === t
                ? "bg-brand-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.35)]"
                : "bg-white/5 text-white/50 border border-white/10 hover:border-brand-500/30 hover:text-white/70"
            }`}
          >
            {t === "all" ? "All" : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center">
          <Zap size={40} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/50 font-medium">No campaigns match your filters</p>
          <button
            onClick={() => { setSearch(""); setType("all"); setPlanFilter("all"); }}
            className="btn-secondary mt-4 text-sm py-2 px-4"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((c) => (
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
  );
}
