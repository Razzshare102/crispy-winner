"use client";
// In-memory store simulating a database for the demo
// In production, replace with real DB (PostgreSQL/MongoDB)

import { User, Campaign, Plan } from "./types";

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    features: ["Access basic campaigns", "Up to 3 campaigns/month", "Community support"],
    color: "from-slate-500 to-slate-600",
    badge: "Free",
  },
  {
    id: "basic",
    name: "Basic",
    price: 9.99,
    features: ["Access basic & social campaigns", "Up to 10 campaigns/month", "Priority support", "Campaign history"],
    color: "from-brand-500 to-brand-600",
    badge: "Basic",
  },
  {
    id: "pro",
    name: "Pro",
    price: 24.99,
    features: ["All campaign types", "Unlimited campaigns", "24/7 priority support", "Advanced analytics", "Early access"],
    color: "from-violet-500 to-purple-600",
    badge: "Pro",
  },
  {
    id: "elite",
    name: "Elite",
    price: 49.99,
    features: ["Everything in Pro", "Exclusive elite campaigns", "Personal account manager", "Custom rewards", "API access"],
    color: "from-accent-500 to-rose-600",
    badge: "Elite",
  },
];

// Seed data
export const initialCampaigns: Campaign[] = [
  {
    id: "c1",
    title: "Twitter Growth Blast",
    description: "Follow, retweet, and engage with our Twitter campaign to earn crypto rewards. Complete all tasks for maximum points.",
    reward: "50 USDT",
    rewardAmount: 50,
    currency: "USDT",
    type: "social",
    status: "active",
    requiredPlan: "free",
    tasks: [
      { id: "t1", description: "Follow @ShareInsider on Twitter", type: "twitter", url: "https://twitter.com" },
      { id: "t2", description: "Retweet our latest pinned post", type: "twitter", url: "https://twitter.com" },
      { id: "t3", description: "Like and comment with #ShareInsider", type: "twitter", url: "https://twitter.com" },
    ],
    participants: 1243,
    maxParticipants: 5000,
    endsAt: "2026-06-01T00:00:00Z",
    createdAt: "2026-05-01T00:00:00Z",
    imageGradient: "from-blue-500 to-cyan-500",
    badge: "Hot 🔥",
  },
  {
    id: "c2",
    title: "Discord Community Builder",
    description: "Join our Discord server, verify your account, and participate in community activities to earn exclusive rewards.",
    reward: "100 USDT",
    rewardAmount: 100,
    currency: "USDT",
    type: "social",
    status: "active",
    requiredPlan: "basic",
    tasks: [
      { id: "t4", description: "Join Discord server", type: "discord", url: "https://discord.com" },
      { id: "t5", description: "Verify your account", type: "discord" },
      { id: "t6", description: "Participate in 3 discussions", type: "discord" },
    ],
    participants: 654,
    maxParticipants: 2000,
    endsAt: "2026-06-15T00:00:00Z",
    createdAt: "2026-05-02T00:00:00Z",
    imageGradient: "from-indigo-500 to-purple-600",
    badge: "Basic+",
  },
  {
    id: "c3",
    title: "DeFi Yield Explorer",
    description: "Explore our DeFi protocol, provide liquidity, and earn massive rewards. Pro-exclusive campaign with premium yields.",
    reward: "500 USDT",
    rewardAmount: 500,
    currency: "USDT",
    type: "defi",
    status: "active",
    requiredPlan: "pro",
    tasks: [
      { id: "t7", description: "Connect your Web3 wallet", type: "other" },
      { id: "t8", description: "Provide $100+ liquidity for 7 days", type: "other" },
      { id: "t9", description: "Share your position on Twitter", type: "twitter" },
    ],
    participants: 89,
    maxParticipants: 500,
    endsAt: "2026-07-01T00:00:00Z",
    createdAt: "2026-05-05T00:00:00Z",
    imageGradient: "from-violet-500 to-pink-500",
    badge: "Pro ⚡",
  },
  {
    id: "c4",
    title: "YouTube Content Creator",
    description: "Create a YouTube video reviewing Share Insider platform and earn big rewards for quality content creation.",
    reward: "250 USDT",
    rewardAmount: 250,
    currency: "USDT",
    type: "content",
    status: "active",
    requiredPlan: "basic",
    tasks: [
      { id: "t10", description: "Create a 5-min review video", type: "youtube" },
      { id: "t11", description: "Include referral link in description", type: "youtube" },
      { id: "t12", description: "Submit video URL for review", type: "youtube" },
    ],
    participants: 312,
    maxParticipants: 1000,
    endsAt: "2026-06-30T00:00:00Z",
    createdAt: "2026-05-03T00:00:00Z",
    imageGradient: "from-red-500 to-orange-500",
    badge: "Creator",
  },
  {
    id: "c5",
    title: "Elite Referral Mastery",
    description: "Refer new users to Share Insider and earn rewards for each successful referral. Elite members get 2x multiplier.",
    reward: "1000 USDT",
    rewardAmount: 1000,
    currency: "USDT",
    type: "referral",
    status: "active",
    requiredPlan: "elite",
    tasks: [
      { id: "t13", description: "Share your unique referral link", type: "other" },
      { id: "t14", description: "Get 10 verified referrals", type: "other" },
      { id: "t15", description: "Referrals must complete one campaign", type: "other" },
    ],
    participants: 34,
    maxParticipants: 200,
    endsAt: "2026-08-01T00:00:00Z",
    createdAt: "2026-05-08T00:00:00Z",
    imageGradient: "from-pink-500 to-rose-600",
    badge: "Elite 👑",
  },
  {
    id: "c6",
    title: "Telegram Army Mobilization",
    description: "Join our Telegram group, invite friends, and participate in AMA sessions for quick crypto rewards.",
    reward: "30 USDT",
    rewardAmount: 30,
    currency: "USDT",
    type: "social",
    status: "active",
    requiredPlan: "free",
    tasks: [
      { id: "t16", description: "Join official Telegram group", type: "telegram" },
      { id: "t17", description: "Invite 3 friends", type: "telegram" },
      { id: "t18", description: "Participate in next AMA", type: "telegram" },
    ],
    participants: 2891,
    maxParticipants: 10000,
    endsAt: "2026-06-10T00:00:00Z",
    createdAt: "2026-04-28T00:00:00Z",
    imageGradient: "from-sky-500 to-blue-600",
    badge: "New",
  },
];

// In-memory "database"
let users: User[] = [
  {
    id: "admin-001",
    email: "admin@shareinsider.com",
    name: "Admin",
    role: "admin",
    plan: "elite",
    joinedAt: "2026-01-01T00:00:00Z",
    completedCampaigns: [],
    notifications: [],
  },
  {
    id: "user-001",
    email: "demo@shareinsider.com",
    name: "Alex Johnson",
    role: "user",
    plan: "pro",
    joinedAt: "2026-03-15T00:00:00Z",
    completedCampaigns: ["c1"],
    notifications: [
      {
        id: "n1",
        message: "Welcome to Share Insider! Start your first campaign.",
        type: "info",
        read: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: "n2",
        message: "Your plan has been upgraded to Pro!",
        type: "success",
        read: false,
        createdAt: new Date().toISOString(),
      },
    ],
  },
];

let campaigns: Campaign[] = [...initialCampaigns];

// User passwords (hashed in production)
const userPasswords: Record<string, string> = {
  "admin@shareinsider.com": "admin123",
  "demo@shareinsider.com": "demo123",
};

// User CRUD
export function getUsers(): User[] {
  return users;
}

export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return users.find((u) => u.email === email);
}

export function verifyPassword(email: string, password: string): boolean {
  return userPasswords[email] === password;
}

export function createUser(data: { email: string; name: string; password: string }): User {
  const newUser: User = {
    id: `user-${Date.now()}`,
    email: data.email,
    name: data.name,
    role: "user",
    plan: "free",
    joinedAt: new Date().toISOString(),
    completedCampaigns: [],
    notifications: [
      {
        id: `n-${Date.now()}`,
        message: `Welcome to Share Insider, ${data.name}! Start earning rewards today.`,
        type: "success",
        read: false,
        createdAt: new Date().toISOString(),
      },
    ],
  };
  users.push(newUser);
  userPasswords[data.email] = data.password;
  return newUser;
}

export function updateUserPlan(userId: string, plan: User["plan"]): User | null {
  const user = users.find((u) => u.id === userId);
  if (!user) return null;
  user.plan = plan;
  user.notifications.push({
    id: `n-${Date.now()}`,
    message: `Your plan has been updated to ${plan.charAt(0).toUpperCase() + plan.slice(1)}!`,
    type: "success",
    read: false,
    createdAt: new Date().toISOString(),
  });
  return user;
}

export function markNotificationsRead(userId: string): void {
  const user = users.find((u) => u.id === userId);
  if (user) {
    user.notifications.forEach((n) => (n.read = true));
  }
}

// Campaign CRUD
export function getCampaigns(): Campaign[] {
  return campaigns;
}

export function getCampaignById(id: string): Campaign | undefined {
  return campaigns.find((c) => c.id === id);
}

export function createCampaign(data: Omit<Campaign, "id" | "createdAt" | "participants">): Campaign {
  const newCampaign: Campaign = {
    ...data,
    id: `c-${Date.now()}`,
    createdAt: new Date().toISOString(),
    participants: 0,
  };
  campaigns.push(newCampaign);
  return newCampaign;
}

export function updateCampaign(id: string, data: Partial<Campaign>): Campaign | null {
  const idx = campaigns.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  campaigns[idx] = { ...campaigns[idx], ...data };
  return campaigns[idx];
}

export function deleteCampaign(id: string): boolean {
  const idx = campaigns.findIndex((c) => c.id === id);
  if (idx === -1) return false;
  campaigns.splice(idx, 1);
  return true;
}

export function joinCampaign(userId: string, campaignId: string): boolean {
  const user = users.find((u) => u.id === userId);
  const campaign = campaigns.find((c) => c.id === campaignId);
  if (!user || !campaign) return false;
  if (user.completedCampaigns.includes(campaignId)) return false;
  user.completedCampaigns.push(campaignId);
  campaign.participants += 1;
  user.notifications.push({
    id: `n-${Date.now()}`,
    message: `You've joined the "${campaign.title}" campaign! Complete tasks to earn ${campaign.reward}.`,
    type: "success",
    read: false,
    createdAt: new Date().toISOString(),
  });
  return true;
}
