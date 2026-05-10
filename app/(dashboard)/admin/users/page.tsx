"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Users, Crown, ChevronDown } from "lucide-react";
import toast from "react-hot-toast";
import { formatDate } from "@/lib/utils";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  plan: string;
  joinedAt: string;
  completedCampaigns: number;
}

const planColors: Record<string, string> = {
  free: "badge-purple",
  basic: "badge-green",
  pro: "badge-yellow",
  elite: "badge-pink",
};

const planOptions = ["free", "basic", "pro", "elite"];

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [filtered, setFiltered] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user || d.user.role !== "admin") { router.push("/login"); return; }
      });

    fetch("/api/admin/users")
      .then((r) => r.json())
      .then((d) => {
        setUsers(d.users || []);
        setFiltered(d.users || []);
      })
      .finally(() => setLoading(false));
  }, [router]);

  useEffect(() => {
    let result = [...users];
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
      );
    }
    if (planFilter !== "all") result = result.filter((u) => u.plan === planFilter);
    setFiltered(result);
  }, [search, planFilter, users]);

  const handlePlanChange = async (userId: string, plan: string) => {
    setUpdatingId(userId);
    setOpenDropdown(null);
    try {
      const res = await fetch(`/api/admin/users/${userId}/plan`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      if (res.ok) {
        toast.success(`Plan updated to ${plan}`);
        setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, plan } : u)));
      } else {
        toast.error("Failed to update plan");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in space-y-6" onClick={() => setOpenDropdown(null)}>
      <div>
        <h1 className="text-2xl font-bold text-white">Users</h1>
        <p className="text-white/50 text-sm mt-1">{users.length} registered users</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-dark pl-10 w-full"
          />
        </div>
        <select
          value={planFilter}
          onChange={(e) => setPlanFilter(e.target.value)}
          className="input-dark py-2.5 text-sm cursor-pointer w-40"
        >
          <option value="all" className="bg-surface-800">All Plans</option>
          {planOptions.map((p) => (
            <option key={p} value={p} className="bg-surface-800 capitalize">{p}</option>
          ))}
        </select>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {["free", "basic", "pro", "elite"].map((p) => {
          const count = users.filter((u) => u.plan === p).length;
          return (
            <div key={p} className={`rounded-xl p-3 border ${planColors[p] === "badge-purple" ? "bg-brand-500/8 border-brand-500/15" : planColors[p] === "badge-green" ? "bg-green-500/8 border-green-500/15" : planColors[p] === "badge-yellow" ? "bg-yellow-500/8 border-yellow-500/15" : "bg-pink-500/8 border-pink-500/15"}`}>
              <p className="text-xl font-bold text-white">{count}</p>
              <p className="text-xs text-white/50 capitalize">{p} users</p>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.05]">
                {["User", "Email", "Role", "Plan", "Campaigns", "Joined", "Assign Plan"].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-white/40 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <Users size={32} className="text-white/20 mx-auto mb-2" />
                    <p className="text-white/40">No users found</p>
                  </td>
                </tr>
              ) : (
                filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500/30 to-accent-500/20 flex items-center justify-center shrink-0">
                          <span className="text-sm font-bold text-white">{u.name.charAt(0)}</span>
                        </div>
                        <p className="text-sm font-medium text-white">{u.name}</p>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-white/50">{u.email}</td>
                    <td className="px-5 py-4">
                      {u.role === "admin" ? (
                        <div className="flex items-center gap-1.5 text-pink-400 text-xs font-semibold">
                          <Crown size={13} />
                          Admin
                        </div>
                      ) : (
                        <span className="text-white/50 text-sm">User</span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge ${planColors[u.plan] || "badge-purple"} capitalize`}>{u.plan}</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-white/50">{u.completedCampaigns}</td>
                    <td className="px-5 py-4 text-sm text-white/50 whitespace-nowrap">{formatDate(u.joinedAt)}</td>
                    <td className="px-5 py-4">
                      {u.role === "admin" ? (
                        <span className="text-white/25 text-xs">—</span>
                      ) : (
                        <div className="relative" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => setOpenDropdown(openDropdown === u.id ? null : u.id)}
                            disabled={updatingId === u.id}
                            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium text-white/70 bg-white/5 border border-white/10 hover:border-brand-500/30 hover:text-white transition-all disabled:opacity-50"
                          >
                            {updatingId === u.id ? (
                              <span className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                              <span className="capitalize">{u.plan}</span>
                            )}
                            <ChevronDown size={12} />
                          </button>

                          {openDropdown === u.id && (
                            <div className="absolute right-0 top-full mt-1 z-20 w-32 rounded-xl bg-surface-700 border border-white/[0.08] shadow-xl overflow-hidden">
                              {planOptions.map((p) => (
                                <button
                                  key={p}
                                  onClick={() => handlePlanChange(u.id, p)}
                                  className={`w-full px-3 py-2.5 text-left text-sm capitalize transition-colors ${
                                    p === u.plan
                                      ? "text-brand-400 bg-brand-500/10"
                                      : "text-white/70 hover:bg-white/5 hover:text-white"
                                  }`}
                                >
                                  {p === u.plan ? `✓ ${p}` : p}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
