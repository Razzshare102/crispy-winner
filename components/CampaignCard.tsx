"use client";
import { useState } from "react";
import { Campaign } from "@/lib/types";
import { timeLeft, progressPercent, campaignTypeIcon, canAccessCampaign } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import { Users, Clock, Trophy, Lock, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

interface CampaignCardProps {
  campaign: Campaign;
  userPlan: string;
  isJoined?: boolean;
  onJoin?: (campaignId: string) => void;
}

const typeColors: Record<string, "purple" | "green" | "yellow" | "pink" | "blue"> = {
  social: "blue",
  referral: "green",
  content: "yellow",
  defi: "pink",
};

export default function CampaignCard({ campaign, userPlan, isJoined, onJoin }: CampaignCardProps) {
  const [loading, setLoading] = useState(false);
  const canAccess = canAccessCampaign(userPlan, campaign.requiredPlan);
  const progress = progressPercent(campaign.participants, campaign.maxParticipants);
  const remaining = timeLeft(campaign.endsAt);

  const handleJoin = async () => {
    if (!canAccess) {
      toast.error(`Upgrade to ${campaign.requiredPlan} plan to join this campaign`);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/campaigns/${campaign.id}/join`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        toast.success("Successfully joined campaign! 🎉");
        onJoin?.(campaign.id);
      } else {
        toast.error(data.error || "Failed to join");
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="campaign-card group relative overflow-hidden">
      {/* Top gradient bar */}
      <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${campaign.imageGradient} opacity-60`} />

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${campaign.imageGradient} flex items-center justify-center text-xl shadow-lg`}>
          {campaignTypeIcon(campaign.type)}
        </div>
        <div className="flex items-center gap-1.5 flex-wrap justify-end">
          {campaign.badge && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/8 text-white/70">
              {campaign.badge}
            </span>
          )}
          <Badge variant={typeColors[campaign.type] || "purple"}>
            {campaign.type}
          </Badge>
        </div>
      </div>

      {/* Title & desc */}
      <h3 className="text-base font-semibold text-white mb-1.5 group-hover:text-brand-300 transition-colors">
        {campaign.title}
      </h3>
      <p className="text-sm text-white/50 leading-relaxed line-clamp-2 mb-4">
        {campaign.description}
      </p>

      {/* Reward */}
      <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
        <Trophy size={16} className="text-yellow-400 shrink-0" />
        <span className="text-sm font-bold text-yellow-400">{campaign.reward}</span>
        <span className="text-white/30 text-xs ml-auto">reward</span>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-white/40 mb-1.5">
          <div className="flex items-center gap-1">
            <Users size={11} />
            <span>{campaign.participants.toLocaleString()} joined</span>
          </div>
          <span>{progress}% full</span>
        </div>
        <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${campaign.imageGradient} rounded-full transition-all duration-500`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.05]">
        <div className="flex items-center gap-1 text-xs text-white/40">
          <Clock size={11} />
          <span>{remaining}</span>
        </div>

        {isJoined ? (
          <div className="flex items-center gap-1.5 text-green-400 text-xs font-semibold">
            <CheckCircle size={14} />
            Joined
          </div>
        ) : !canAccess ? (
          <button
            onClick={() => toast.error(`Upgrade to ${campaign.requiredPlan} plan to unlock`)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/40 text-xs font-medium hover:border-brand-500/30 transition-colors"
          >
            <Lock size={12} />
            {campaign.requiredPlan} plan
          </button>
        ) : (
          <Button size="sm" loading={loading} onClick={handleJoin}>
            Join Campaign
          </Button>
        )}
      </div>
    </div>
  );
}
