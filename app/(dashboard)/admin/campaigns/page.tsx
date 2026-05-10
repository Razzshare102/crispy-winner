"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Campaign } from "@/lib/types";
import { Plus, Pencil, Trash2, Search, X, Save, Users, Trophy } from "lucide-react";
import toast from "react-hot-toast";
import { timeLeft, progressPercent } from "@/lib/utils";

const EMPTY_FORM = {
  title: "",
  description: "",
  reward: "",
  rewardAmount: 0,
  currency: "USDT",
  type: "social" as Campaign["type"],
  status: "active" as Campaign["status"],
  requiredPlan: "free" as Campaign["requiredPlan"],
  maxParticipants: 1000,
  endsAt: "",
  imageGradient: "from-brand-500 to-violet-500",
  badge: "",
  tasks: [{ id: "t1", description: "", type: "twitter" as const }],
};

const GRADIENTS = [
  "from-brand-500 to-violet-500",
  "from-blue-500 to-cyan-500",
  "from-pink-500 to-rose-500",
  "from-yellow-500 to-orange-500",
  "from-green-500 to-emerald-500",
  "from-red-500 to-orange-500",
  "from-sky-500 to-blue-600",
  "from-violet-500 to-purple-600",
];

export default function AdminCampaignsPage() {
  const router = useRouter();
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [saving, setSaving] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user || d.user.role !== "admin") { router.push("/login"); return; }
      });
    loadCampaigns();
  }, [router]);

  const loadCampaigns = () => {
    fetch("/api/campaigns")
      .then((r) => r.json())
      .then((d) => setCampaigns(d.campaigns || []))
      .finally(() => setLoading(false));
  };

  const filtered = campaigns.filter(
    (c) => !search || c.title.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setForm({ ...EMPTY_FORM });
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (c: Campaign) => {
    setForm({
      title: c.title,
      description: c.description,
      reward: c.reward,
      rewardAmount: c.rewardAmount,
      currency: c.currency,
      type: c.type,
      status: c.status,
      requiredPlan: c.requiredPlan,
      maxParticipants: c.maxParticipants,
      endsAt: c.endsAt.split("T")[0],
      imageGradient: c.imageGradient,
      badge: c.badge || "",
      tasks: c.tasks.map((t) => ({ id: t.id, description: t.description, type: t.type as "twitter" })),
    });
    setEditId(c.id);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.description || !form.reward || !form.endsAt) {
      toast.error("Please fill all required fields");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        endsAt: new Date(form.endsAt).toISOString(),
        tasks: form.tasks.filter((t) => t.description.trim()),
      };

      const url = editId ? `/api/campaigns/${editId}` : "/api/campaigns";
      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success(editId ? "Campaign updated!" : "Campaign created!");
        setShowForm(false);
        loadCampaigns();
      } else {
        const d = await res.json();
        toast.error(d.error || "Failed to save");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await fetch(`/api/campaigns/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Campaign deleted");
      setCampaigns((prev) => prev.filter((c) => c.id !== id));
    } else {
      toast.error("Failed to delete");
    }
    setDeleteId(null);
  };

  const addTask = () => {
    setForm((f) => ({
      ...f,
      tasks: [...f.tasks, { id: `t${Date.now()}`, description: "", type: "twitter" as const }],
    }));
  };

  const removeTask = (idx: number) => {
    setForm((f) => ({ ...f, tasks: f.tasks.filter((_, i) => i !== idx) }));
  };

  const statusBadge = (s: string) => ({
    active: "badge-green",
    paused: "badge-yellow",
    ended: "badge-red",
  }[s] || "badge-purple");

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Campaigns</h1>
          <p className="text-white/50 text-sm mt-1">{campaigns.length} total campaigns</p>
        </div>
        <button onClick={openCreate} className="btn-primary py-2.5 px-4 text-sm flex items-center gap-2">
          <Plus size={15} />
          Create Campaign
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          type="text"
          placeholder="Search campaigns…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-dark pl-10 w-full max-w-sm"
        />
      </div>

      {/* Table */}
      <div className="glass-card rounded-2xl overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.05]">
                {["Campaign", "Type", "Reward", "Plan", "Status", "Participants", "Ends", "Actions"].map((h) => (
                  <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold text-white/40 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-white/40">
                    No campaigns found. Create your first campaign!
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${c.imageGradient} flex items-center justify-center text-sm shrink-0`}>
                          {c.type === "social" ? "🌐" : c.type === "defi" ? "💎" : c.type === "content" ? "🎬" : "🔗"}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{c.title}</p>
                          <p className="text-xs text-white/40 line-clamp-1 max-w-[200px]">{c.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="badge badge-purple capitalize">{c.type}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5 text-yellow-400 text-sm font-semibold">
                        <Trophy size={13} />
                        {c.reward}
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="badge badge-purple capitalize text-[11px]">{c.requiredPlan}+</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`badge ${statusBadge(c.status)} capitalize`}>{c.status}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-xs text-white/60">
                          <Users size={11} />
                          {c.participants.toLocaleString()} / {c.maxParticipants.toLocaleString()}
                        </div>
                        <div className="w-20 h-1 bg-white/[0.06] rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${c.imageGradient} rounded-full`}
                            style={{ width: `${progressPercent(c.participants, c.maxParticipants)}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-white/50">{timeLeft(c.endsAt)}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => openEdit(c)}
                          className="p-2 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 hover:bg-brand-500/20 transition-colors"
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          onClick={() => setDeleteId(c.id)}
                          className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Campaign Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative w-full max-w-2xl my-8 glass-card rounded-2xl p-6 animate-fade-up">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-white">{editId ? "Edit Campaign" : "Create Campaign"}</h2>
              <button onClick={() => setShowForm(false)} className="p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Title *</label>
                  <input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="input-dark" placeholder="Campaign title" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Reward *</label>
                  <input type="text" value={form.reward} onChange={(e) => setForm({ ...form, reward: e.target.value })} className="input-dark" placeholder="e.g. 100 USDT" />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-white/70">Description *</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-dark h-24 resize-none" placeholder="Campaign description…" />
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Campaign["type"] })} className="input-dark cursor-pointer">
                    {["social", "referral", "content", "defi"].map((t) => (
                      <option key={t} value={t} className="bg-surface-800 capitalize">{t}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as Campaign["status"] })} className="input-dark cursor-pointer">
                    {["active", "paused", "ended"].map((s) => (
                      <option key={s} value={s} className="bg-surface-800 capitalize">{s}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Required Plan</label>
                  <select value={form.requiredPlan} onChange={(e) => setForm({ ...form, requiredPlan: e.target.value as Campaign["requiredPlan"] })} className="input-dark cursor-pointer">
                    {["free", "basic", "pro", "elite"].map((p) => (
                      <option key={p} value={p} className="bg-surface-800 capitalize">{p}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Max Participants</label>
                  <input type="number" value={form.maxParticipants} onChange={(e) => setForm({ ...form, maxParticipants: Number(e.target.value) })} className="input-dark" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Ends At *</label>
                  <input type="date" value={form.endsAt} onChange={(e) => setForm({ ...form, endsAt: e.target.value })} className="input-dark" />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Badge (optional)</label>
                  <input type="text" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} className="input-dark" placeholder="e.g. Hot 🔥" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-medium text-white/70">Color Gradient</label>
                  <div className="flex flex-wrap gap-2">
                    {GRADIENTS.map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setForm({ ...form, imageGradient: g })}
                        className={`w-8 h-8 rounded-lg bg-gradient-to-br ${g} transition-all ${form.imageGradient === g ? "ring-2 ring-white scale-110" : "opacity-60 hover:opacity-100"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Tasks */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-white/70">Tasks</label>
                  <button type="button" onClick={addTask} className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1">
                    <Plus size={12} /> Add task
                  </button>
                </div>
                <div className="space-y-2">
                  {form.tasks.map((task, idx) => (
                    <div key={task.id} className="flex gap-2">
                      <input
                        type="text"
                        value={task.description}
                        onChange={(e) => {
                          const tasks = [...form.tasks];
                          tasks[idx] = { ...tasks[idx], description: e.target.value };
                          setForm({ ...form, tasks });
                        }}
                        className="input-dark flex-1 text-sm py-2"
                        placeholder={`Task ${idx + 1} description…`}
                      />
                      {form.tasks.length > 1 && (
                        <button type="button" onClick={() => removeTask(idx)} className="p-2 rounded-lg text-red-400/60 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                          <X size={14} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1 py-2.5 text-sm">
                  Cancel
                </button>
                <button type="button" onClick={handleSave} disabled={saving} className="btn-primary flex-1 py-2.5 text-sm flex items-center justify-center gap-2">
                  {saving ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Save size={14} />
                  )}
                  {editId ? "Save Changes" : "Create Campaign"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteId(null)} />
          <div className="relative glass-card rounded-2xl p-6 max-w-sm w-full animate-fade-up text-center">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
              <Trash2 size={24} className="text-red-400" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Delete Campaign?</h3>
            <p className="text-white/50 text-sm mb-6">This action cannot be undone. All campaign data will be permanently removed.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="btn-secondary flex-1 py-2.5 text-sm">Cancel</button>
              <button onClick={() => handleDelete(deleteId)} className="btn-danger flex-1 py-2.5 text-sm bg-gradient-to-r from-red-600 to-rose-600 text-white rounded-xl font-semibold hover:shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
