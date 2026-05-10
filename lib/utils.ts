import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function timeLeft(endsAt: string): string {
  const diff = new Date(endsAt).getTime() - Date.now();
  if (diff <= 0) return "Ended";
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  if (days > 0) return `${days}d ${hours}h left`;
  return `${hours}h left`;
}

export function progressPercent(current: number, max: number): number {
  return Math.min(Math.round((current / max) * 100), 100);
}

export const PLAN_LEVELS: Record<string, number> = {
  free: 0,
  basic: 1,
  pro: 2,
  elite: 3,
};

export function canAccessCampaign(userPlan: string, requiredPlan: string): boolean {
  return PLAN_LEVELS[userPlan] >= PLAN_LEVELS[requiredPlan];
}

export function planColor(plan: string): string {
  const colors: Record<string, string> = {
    free: "badge-purple",
    basic: "badge-green",
    pro: "badge-yellow",
    elite: "badge-pink",
  };
  return colors[plan] || "badge-purple";
}

export function campaignTypeIcon(type: string): string {
  const icons: Record<string, string> = {
    social: "🌐",
    referral: "🔗",
    content: "🎬",
    defi: "💎",
  };
  return icons[type] || "⚡";
}
