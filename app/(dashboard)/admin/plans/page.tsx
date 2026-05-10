"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PLANS } from "@/lib/store";
import { CheckCircle, Users, Zap, Crown } from "lucide-react";
import toast from "react-hot-toast";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  plan: string;
  role: string;
}

export default function AdminPlansPage() {
  const router = useRouter();
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<string>("");
  const [selectedPlan, setSelectedPlan] = useState<string>("basic");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user || d.user.role !== "admin") { router.push("/login"); return; }
      });

    fetch("/api/admin/users")
      .then((r) => r.json())
      .then((d) => setUsers((d.users || []).filter((u: AdminUser) => u.role !== "admin")))
      .finally(() => setLoading(false));
  }, [router]);

  const handleAssign = async () => {
    if (!selectedUser || !selectedPlan) {
      toast.error("Select a user and plan first");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/users/${selectedUser}/plan`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: selectedPlan }),
      });
      if (res.ok) {
        toast.success("Plan assigned successfully! 🎉");
        setUsers((prev) =>
          prev.map((u) => (u.id === selectedUser ? { ...u, plan: selectedPlan } : u))
        );
        setSelectedUser("");
      } else {
        const d = await res.json();
        toast.error(d.error || "Failed to assign plan");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const planDistribution = PLANS.map((p) => ({
    ...p,
    count: users.filter((u) => u.plan === p.id).length,
  }));

  const planGradients: Record<string, string> = {
    free: "from-slate-600 to-slate-700",
    basic: "from-brand-500 to-brand-700",
    pro: "from-violet-500 to-purple-700",
    elite: "from-pink-500 to-rose-700",
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  const selectedUserObj = users.find((u) => u.id === selectedUser);

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Plan Management</h1>
        <p className="text-white/50 text-sm mt-1">Assign and manage user membership plans</p>
      </div>

      {/* Plan distribution */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {planDistribution.map((p) => (
          <div key={p.id} className={`rounded-2xl p-5 bg-gradient-to-br ${planGradients[p.id]} relative overflow-hidden`}>
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white/70 text-xs font-semibold uppercase tracking-wider">{p.name}</span>
                <Zap size={14} className="text-white/50" />
              </div>
              <p className="text-3xl font-black text-white">{p.count}</p>
              <p className="text-white/60 text-xs mt-0.5">users</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Assign Plan */}
        <div className="glass-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-500/10 border border-brand-500/15 flex items-center justify-center">
              <Crown size={16} className="text-brand-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold">Assign Plan to User</h2>
              <p className="text-white/45 text-xs">Manually set a user&apos;s membership tier</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-white/70">Select User</label>
              <select
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                className="input-dark cursor-pointer"
              >
                <option value="" className="bg-surface-800">Choose a user…</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id} className="bg-surface-800">
                    {u.name} ({u.email}) — {u.plan}
                  </option>
                ))}
              </select>
            </div>

            {selectedUserObj && (
              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-500/30 to-accent-500/20 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-white">{selectedUserObj.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{selectedUserObj.name}</p>
                  <p className="text-xs text-white/40">Current plan: <span className="text-brand-400 font-medium capitalize">{selectedUserObj.plan}</span></p>
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-white/70">Select Plan</label>
              <div className="grid grid-cols-2 gap-2">
                {PLANS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedPlan(p.id)}
                    className={`p-3 rounded-xl text-sm font-medium transition-all text-left ${
                      selectedPlan === p.id
                        ? `bg-gradient-to-br ${planGradients[p.id]} text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]`
                        : "bg-white/[0.03] border border-white/[0.06] text-white/60 hover:border-brand-500/25"
                    }`}
                  >
                    <div className="font-bold">{p.name}</div>
                    <div className={`text-xs mt-0.5 ${selectedPlan === p.id ? "text-white/70" : "text-white/35"}`}>
                      {p.price === 0 ? "Free" : `$${p.price}/mo`}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleAssign}
              disabled={!selectedUser || saving}
              className="btn-primary w-full py-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Assigning…
                </span>
              ) : (
                "Assign Plan"
              )}
            </button>
          </div>
        </div>

        {/* Plans overview */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center">
              <Zap size={16} className="text-violet-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold">Plan Features</h2>
              <p className="text-white/45 text-xs">What each tier unlocks</p>
            </div>
          </div>

          <div className="space-y-3">
            {PLANS.map((p) => (
              <div key={p.id} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${planGradients[p.id]} flex items-center justify-center`}>
                      <Zap size={11} className="text-white" fill="white" />
                    </div>
                    <span className="text-white font-semibold text-sm">{p.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={12} className="text-white/30" />
                    <span className="text-xs text-white/40">{planDistribution.find((d) => d.id === p.id)?.count || 0} users</span>
                  </div>
                </div>
                <ul className="space-y-1">
                  {p.features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-center gap-2 text-xs text-white/50">
                      <CheckCircle size={10} className="text-brand-400/60 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Users with plans table */}
      <div className="glass-card rounded-2xl overflow-hidden p-0">
        <div className="px-5 py-4 border-b border-white/[0.05]">
          <h2 className="text-white font-semibold">All Users & Plans</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.05] bg-white/[0.01]">
                {["User", "Email", "Current Plan", "Update"].map((h) => (
                  <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500/25 to-accent-500/15 flex items-center justify-center shrink-0">
                        <span className="text-xs font-bold text-white">{u.name.charAt(0)}</span>
                      </div>
                      <span className="text-sm text-white">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-white/50">{u.email}</td>
                  <td className="px-5 py-3.5">
                    <span className={`badge capitalize text-[11px] ${
                      u.plan === "free" ? "badge-purple" :
                      u.plan === "basic" ? "badge-green" :
                      u.plan === "pro" ? "badge-yellow" : "badge-pink"
                    }`}>{u.plan}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <button
                      onClick={() => { setSelectedUser(u.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                      className="text-xs text-brand-400 hover:text-brand-300 font-medium transition-colors"
                    >
                      Assign plan →
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
