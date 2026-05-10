"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Zap,
  LayoutDashboard,
  Megaphone,
  Users,
  Settings,
  LogOut,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Bell,
  Star,
  BarChart2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  role?: "user" | "admin";
  userName?: string;
  userPlan?: string;
  unreadCount?: number;
}

const userLinks = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Campaigns", href: "/dashboard/campaigns", icon: Megaphone },
  { label: "My Plan", href: "/dashboard/plan", icon: Star },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

const adminLinks = [
  { label: "Overview", href: "/admin", icon: BarChart2 },
  { label: "Campaigns", href: "/admin/campaigns", icon: Megaphone },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Plans", href: "/admin/plans", icon: Star },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

const planColors: Record<string, string> = {
  free: "bg-slate-500/20 text-slate-300",
  basic: "bg-brand-500/20 text-brand-300",
  pro: "bg-violet-500/20 text-violet-300",
  elite: "bg-pink-500/20 text-pink-300",
};

export default function Sidebar({ role = "user", userName = "User", userPlan = "free", unreadCount = 0 }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  const links = role === "admin" ? adminLinks : userLinks;

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  };

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen sticky top-0 transition-all duration-300",
        "bg-surface-800 border-r border-white/[0.06]",
        collapsed ? "w-[72px]" : "w-64"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center gap-3 px-4 py-5 border-b border-white/[0.05]", collapsed && "justify-center px-2")}>
        <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.35)]">
          <Zap size={18} className="text-white" fill="white" />
        </div>
        {!collapsed && (
          <div>
            <span className="text-base font-bold gradient-text">Share Insider</span>
            {role === "admin" && (
              <div className="flex items-center gap-1 mt-0.5">
                <ShieldCheck size={10} className="text-pink-400" />
                <span className="text-[10px] text-pink-400 font-medium">Admin Panel</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-surface-600 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors z-10"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {links.map(({ label, href, icon: Icon }) => {
          const active = pathname === href || (href !== "/dashboard" && href !== "/admin" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "sidebar-link",
                active && "active",
                collapsed && "justify-center px-2"
              )}
              title={collapsed ? label : undefined}
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && (
                <span className="flex-1">{label}</span>
              )}
              {!collapsed && label === "Notifications" && unreadCount > 0 && (
                <span className="ml-auto w-5 h-5 rounded-full bg-brand-500 text-white text-[10px] flex items-center justify-center font-bold">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User info */}
      <div className={cn("border-t border-white/[0.05] p-3", collapsed && "px-2")}>
        {!collapsed ? (
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/5 transition-colors">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500/40 to-accent-500/30 border border-brand-500/20 flex items-center justify-center shrink-0">
              <span className="text-sm font-bold text-white">
                {userName.charAt(0).toUpperCase()}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{userName}</p>
              <span className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded-full capitalize", planColors[userPlan] || planColors.free)}>
                {userPlan}
              </span>
            </div>
          </div>
        ) : (
          <div className="w-9 h-9 mx-auto rounded-xl bg-gradient-to-br from-brand-500/40 to-accent-500/30 border border-brand-500/20 flex items-center justify-center">
            <span className="text-sm font-bold text-white">
              {userName.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={cn(
            "sidebar-link w-full mt-1 text-red-400/70 hover:text-red-400 hover:bg-red-500/10",
            collapsed && "justify-center px-2"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut size={16} className="shrink-0" />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}
