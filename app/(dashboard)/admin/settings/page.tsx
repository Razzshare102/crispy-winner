"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Settings, Globe, Shield, Bell, Database } from "lucide-react";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user || d.user.role !== "admin") { router.push("/login"); return; }
      })
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  const sections = [
    {
      icon: Globe,
      title: "Platform Settings",
      desc: "General platform configuration",
      fields: [
        { label: "Platform Name", value: "Share Insider", type: "text" },
        { label: "Platform URL", value: "https://shareinsider.com", type: "text" },
        { label: "Support Email", value: "support@shareinsider.com", type: "email" },
      ],
    },
    {
      icon: Shield,
      title: "Security Settings",
      desc: "Authentication and security configuration",
      fields: [
        { label: "JWT Secret (masked)", value: "••••••••••••••••••••••", type: "text" },
        { label: "Session Duration", value: "7 days", type: "text" },
        { label: "Max Login Attempts", value: "5", type: "number" },
      ],
    },
    {
      icon: Bell,
      title: "Notification Settings",
      desc: "Configure platform notifications",
      fields: [
        { label: "SMTP Host", value: "smtp.mailgun.org", type: "text" },
        { label: "SMTP Port", value: "587", type: "text" },
        { label: "From Email", value: "noreply@shareinsider.com", type: "email" },
      ],
    },
    {
      icon: Database,
      title: "Database Settings",
      desc: "Database connection configuration",
      fields: [
        { label: "DB Type", value: "In-Memory (Demo)", type: "text" },
        { label: "Connection String", value: "mongodb://localhost:27017/shareinsider", type: "text" },
        { label: "Pool Size", value: "10", type: "number" },
      ],
    },
  ];

  return (
    <div className="p-6 max-w-3xl mx-auto animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Admin Settings</h1>
        <p className="text-white/50 text-sm mt-1">Configure platform-wide settings</p>
      </div>

      {sections.map((s) => (
        <div key={s.title} className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-3 pb-4 border-b border-white/[0.05]">
            <div className="w-9 h-9 rounded-xl bg-brand-500/10 border border-brand-500/15 flex items-center justify-center">
              <s.icon size={16} className="text-brand-400" />
            </div>
            <div>
              <h2 className="text-white font-semibold">{s.title}</h2>
              <p className="text-white/45 text-xs">{s.desc}</p>
            </div>
          </div>
          <div className="space-y-3">
            {s.fields.map((f) => (
              <div key={f.label} className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-white/60">{f.label}</label>
                <input
                  type={f.type}
                  defaultValue={f.value}
                  className="input-dark text-sm"
                />
              </div>
            ))}
          </div>
          <button
            onClick={() => toast.success(`${s.title} saved! (Demo)`)}
            className="btn-primary py-2 px-4 text-sm"
          >
            Save {s.title.split(" ")[0]}
          </button>
        </div>
      ))}

      {/* System info */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <Settings size={16} className="text-white/40" />
          <h2 className="text-white/60 font-semibold text-sm">System Information</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Version", value: "1.0.0" },
            { label: "Node.js", value: "v20.x" },
            { label: "Next.js", value: "14.2.3" },
            { label: "Environment", value: "Development" },
          ].map((i) => (
            <div key={i.label} className="flex justify-between p-2.5 rounded-lg bg-white/[0.02]">
              <span className="text-xs text-white/40">{i.label}</span>
              <span className="text-xs text-white/70 font-medium">{i.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
