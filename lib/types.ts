export interface User {
  id: string;
  email: string;
  name: string;
  role: "user" | "admin";
  plan: "free" | "basic" | "pro" | "elite";
  joinedAt: string;
  avatar?: string;
  completedCampaigns: string[];
  notifications: Notification[];
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  reward: string;
  rewardAmount: number;
  currency: string;
  type: "social" | "referral" | "content" | "defi";
  status: "active" | "paused" | "ended";
  requiredPlan: "free" | "basic" | "pro" | "elite";
  tasks: Task[];
  participants: number;
  maxParticipants: number;
  endsAt: string;
  createdAt: string;
  imageGradient: string;
  badge?: string;
}

export interface Task {
  id: string;
  description: string;
  type: "twitter" | "discord" | "telegram" | "youtube" | "other";
  url?: string;
}

export interface Plan {
  id: "free" | "basic" | "pro" | "elite";
  name: string;
  price: number;
  features: string[];
  color: string;
  badge: string;
}

export interface Notification {
  id: string;
  message: string;
  type: "info" | "success" | "warning";
  read: boolean;
  createdAt: string;
}
