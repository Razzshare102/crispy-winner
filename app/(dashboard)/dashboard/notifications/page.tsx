"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User, Notification } from "@/lib/types";
import { Bell, CheckCheck, Info, CheckCircle, AlertTriangle } from "lucide-react";
import { formatDate } from "@/lib/utils";
import toast from "react-hot-toast";

const typeIcons = {
  info: { Icon: Info, color: "text-brand-400", bg: "bg-brand-500/10 border-brand-500/15" },
  success: { Icon: CheckCircle, color: "text-green-400", bg: "bg-green-500/10 border-green-500/15" },
  warning: { Icon: AlertTriangle, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/15" },
};

export default function NotificationsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user) { router.push("/login"); return; }
        setNotifications(d.user.notifications || []);
      })
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  const markAllRead = async () => {
    await fetch("/api/notifications/read", { method: "POST" });
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="p-6 max-w-3xl mx-auto animate-fade-in space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <p className="text-white/50 text-sm mt-1">
            {unreadCount > 0 ? `${unreadCount} unread` : "All caught up!"}
          </p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-secondary text-sm py-2 px-4 flex items-center gap-2">
            <CheckCheck size={14} />
            Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center">
          <Bell size={40} className="text-white/20 mx-auto mb-3" />
          <p className="text-white/50">No notifications yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {[...notifications].reverse().map((n) => {
            const { Icon, color, bg } = typeIcons[n.type] || typeIcons.info;
            return (
              <div
                key={n.id}
                className={`flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200 ${
                  !n.read ? bg : "bg-white/[0.02] border-white/[0.05]"
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${!n.read ? bg : "bg-white/5 border border-white/10"}`}>
                  <Icon size={16} className={!n.read ? color : "text-white/30"} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm ${!n.read ? "text-white" : "text-white/50"}`}>{n.message}</p>
                  <p className="text-xs text-white/30 mt-1">{formatDate(n.createdAt)}</p>
                </div>
                {!n.read && (
                  <div className="w-2 h-2 rounded-full bg-brand-400 shrink-0 mt-1.5" />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
