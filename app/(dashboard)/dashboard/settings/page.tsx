"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/lib/types";
import { User as UserIcon, Mail, Shield, Bell, Palette } from "lucide-react";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user) { router.push("/login"); return; }
        setUser(d.user);
        setName(d.user.name);
      })
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  const sections = [
    {
      icon: UserIcon,
      title: "Profile Information",
      desc: "Update your name and public details",
      content: (
        <div className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-white/70">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input-dark"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-white/70">Email</label>
            <input type="email" value={user.email} disabled className="input-dark opacity-50 cursor-not-allowed" />
            <p className="text-xs text-white/30">Email cannot be changed after registration</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-white/70">Member Since</label>
            <input type="text" value={formatDate(user.joinedAt)} disabled className="input-dark opacity-50 cursor-not-allowed" />
          </div>
          <button
            onClick={() => toast.success("Profile updated! (Demo)")}
            className="btn-primary py-2.5 px-5 text-sm"
          >
            Save Changes
          </button>
        </div>
      ),
    },
    {
      icon: Shield,
      title: "Security",
      desc: "Manage your password and security settings",
      content: (
        <div className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-white/70">Current Password</label>
            <input type="password" placeholder="••••••••" className="input-dark" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-white/70">New Password</label>
            <input type="password" placeholder="••••••••" className="input-dark" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-white/70">Confirm New Password</label>
            <input type="password" placeholder="••••••••" className="input-dark" />
          </div>
          <button
            onClick={() => toast.success("Password updated! (Demo)")}
            className="btn-primary py-2.5 px-5 text-sm"
          >
            Update Password
          </button>
        </div>
      ),
    },
    {
      icon: Bell,
      title: "Notifications",
      desc: "Choose what updates you receive",
      content: (
        <div className="space-y-3">
          {[
            { label: "Campaign updates", sub: "Get notified when new campaigns go live" },
            { label: "Reward alerts", sub: "Receive alerts when rewards are ready to claim" },
            { label: "Plan changes", sub: "Notifications about your plan status" },
            { label: "Platform news", sub: "Important announcements from Share Insider" },
          ].map((item, i) => (
            <div key={item.label} className="flex items-center justify-between p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <div>
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-xs text-white/40 mt-0.5">{item.sub}</p>
              </div>
              <button
                onClick={() => toast.success(`${item.label} toggled (Demo)`)}
                className="w-11 h-6 rounded-full bg-brand-500 relative transition-colors"
              >
                <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all ${i % 2 === 0 ? "left-5" : "left-0.5"}`} />
              </button>
            </div>
          ))}
        </div>
      ),
    },
    {
      icon: Palette,
      title: "Appearance",
      desc: "Customize your dashboard look",
      content: (
        <div className="space-y-3">
          {["Dark (Default)", "Dark Purple", "Dark Midnight"].map((theme) => (
            <button
              key={theme}
              onClick={() => toast.success(`${theme} theme selected (Demo)`)}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all ${
                theme === "Dark (Default)"
                  ? "border-brand-500/40 bg-brand-500/5"
                  : "border-white/[0.05] bg-white/[0.02] hover:border-brand-500/20"
              }`}
            >
              <div className={`w-8 h-8 rounded-lg ${
                theme === "Dark (Default)" ? "bg-gradient-to-br from-surface-700 to-surface-900" :
                theme === "Dark Purple" ? "bg-gradient-to-br from-violet-900 to-surface-900" :
                "bg-gradient-to-br from-blue-900 to-surface-900"
              }`} />
              <span className="text-sm text-white/70">{theme}</span>
              {theme === "Dark (Default)" && (
                <span className="ml-auto text-xs text-brand-400 font-medium">Active</span>
              )}
            </button>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 max-w-3xl mx-auto animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-white/50 text-sm mt-1">Manage your account preferences</p>
      </div>

      {/* Avatar display */}
      <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500/40 to-accent-500/30 border border-brand-500/20 flex items-center justify-center">
          <span className="text-2xl font-black text-white">{user.name.charAt(0).toUpperCase()}</span>
        </div>
        <div>
          <p className="text-white font-semibold text-lg">{user.name}</p>
          <p className="text-white/45 text-sm">{user.email}</p>
          <div className="flex items-center gap-2 mt-1">
            <Mail size={11} className="text-white/30" />
            <span className="text-xs text-white/30">Verified</span>
          </div>
        </div>
      </div>

      {sections.map((s) => (
        <div key={s.title} className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-500/10 border border-brand-500/15 flex items-center justify-center">
              <s.icon size={16} className="text-brand-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold text-base">{s.title}</h2>
              <p className="text-white/45 text-xs">{s.desc}</p>
            </div>
          </div>
          <div className="border-t border-white/[0.05] pt-4">
            {s.content}
          </div>
        </div>
      ))}
    </div>
  );
}
