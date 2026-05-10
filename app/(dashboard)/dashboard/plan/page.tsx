"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { User } from "@/lib/types";
import { PLANS } from "@/lib/store";
import { CheckCircle, Star, Zap, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

export default function PlanPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (!d.user) { router.push("/login"); return; }
        setUser(d.user);
      })
      .catch(() => router.push("/login"))
      .finally(() => setLoading(false));
  }, [router]);

  const handleUpgrade = (planId: string) => {
    toast.success("Contact your admin to upgrade your plan! 🚀");
    // In production, this would redirect to a payment page
  };

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
      </div>
    );
  }

  const planOrder = ["free", "basic", "pro", "elite"];
  const currentIdx = planOrder.indexOf(user.plan);

  const planGradients: Record<string, string> = {
    free: "from-slate-600 to-slate-700",
    basic: "from-brand-500 to-brand-700",
    pro: "from-violet-500 to-purple-700",
    elite: "from-pink-500 to-rose-700",
  };

  return (
    <div className="p-6 max-w-5xl mx-auto animate-fade-in space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">My Plan</h1>
        <p className="text-white/50 text-sm mt-1">Manage your membership and unlock more campaigns</p>
      </div>

      {/* Current plan banner */}
      <div className={`rounded-2xl p-6 bg-gradient-to-br ${planGradients[user.plan]} relative overflow-hidden`}>
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        <div className="relative flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-white/70 text-sm mb-1">Your current plan</p>
            <h2 className="text-3xl font-black text-white capitalize">{user.plan}</h2>
            <p className="text-white/60 text-sm mt-1">
              {user.plan === "elite" ? "You have the highest tier — enjoy all benefits!" : "Upgrade to unlock more rewards and campaigns."}
            </p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center">
            <Star size={24} className="text-white" fill="white" />
          </div>
        </div>
      </div>

      {/* Plan comparison */}
      <div>
        <h2 className="text-lg font-bold text-white mb-4">Available Plans</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PLANS.map((plan) => {
            const planIdx = planOrder.indexOf(plan.id);
            const isCurrent = plan.id === user.plan;
            const isUpgrade = planIdx > currentIdx;
            const isDowngrade = planIdx < currentIdx;

            return (
              <div
                key={plan.id}
                className={cn(
                  "relative glass-card rounded-2xl p-5 transition-all duration-300",
                  isCurrent && "border-brand-500/40 shadow-[0_0_25px_rgba(99,102,241,0.15)]",
                  isUpgrade && "hover:-translate-y-1 cursor-pointer"
                )}
              >
                {isCurrent && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white bg-brand-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]">
                      Current
                    </span>
                  </div>
                )}

                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4`}>
                  <Zap size={16} className="text-white" fill="white" />
                </div>

                <h3 className="text-white font-bold text-lg mb-1">{plan.name}</h3>
                <p className="text-2xl font-black text-white mb-4">
                  {plan.price === 0 ? "Free" : `$${plan.price}`}
                  {plan.price > 0 && <span className="text-sm text-white/40 font-normal">/mo</span>}
                </p>

                <ul className="space-y-2 mb-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-white/65">
                      <CheckCircle size={12} className="text-brand-400 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                {isCurrent ? (
                  <div className="w-full py-2 rounded-xl text-center text-xs font-semibold text-brand-400 bg-brand-500/10 border border-brand-500/20">
                    ✓ Active Plan
                  </div>
                ) : isUpgrade ? (
                  <button
                    onClick={() => handleUpgrade(plan.id)}
                    className="w-full py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-brand-500 to-brand-600 hover:shadow-[0_0_15px_rgba(99,102,241,0.4)] transition-all"
                  >
                    Upgrade to {plan.name}
                  </button>
                ) : (
                  <div className="w-full py-2 rounded-xl text-center text-xs font-semibold text-white/30 bg-white/5 border border-white/8 flex items-center justify-center gap-1.5">
                    <Lock size={11} />
                    Downgrade
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Info note */}
      <div className="glass-card rounded-2xl p-5 border-brand-500/10">
        <div className="flex items-start gap-3">
          <Star size={18} className="text-brand-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-white font-medium text-sm">Plan assignment is managed by admins</p>
            <p className="text-white/50 text-sm mt-1">
              Plans are assigned manually by our admin team. Contact support or request an upgrade through the platform. Your plan determines which campaigns you can access and your reward multiplier.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
