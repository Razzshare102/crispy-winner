import Navbar from "@/components/Navbar";
import Link from "next/link";
import {
  Zap, Trophy, Users, Shield, TrendingUp, Globe, Twitter,
  MessageCircle, Youtube, ArrowRight, CheckCircle, Star,
  ChevronDown
} from "lucide-react";

const features = [
  {
    icon: Megaphone,
    title: "Join Campaigns",
    desc: "Browse dozens of active campaigns across social media, DeFi, content creation, and more.",
    gradient: "from-brand-500 to-violet-500",
  },
  {
    icon: Trophy,
    title: "Earn Rewards",
    desc: "Complete tasks and earn real crypto rewards. USDT, BNB, and exclusive tokens await.",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Shield,
    title: "Secure & Trusted",
    desc: "Your funds and data are protected with enterprise-grade security and smart contract verification.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: TrendingUp,
    title: "Level Up",
    desc: "Unlock elite campaigns and premium rewards by upgrading your membership plan.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    icon: Globe,
    title: "Global Community",
    desc: "Connect with thousands of creators and earners from around the world.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: Zap,
    title: "Instant Payouts",
    desc: "No waiting, no delays. Get your rewards instantly after task verification.",
    gradient: "from-violet-500 to-purple-500",
  },
];

const steps = [
  { num: "01", title: "Create Account", desc: "Sign up for free in under 60 seconds. No credit card required." },
  { num: "02", title: "Browse Campaigns", desc: "Explore active campaigns and choose ones that match your skills." },
  { num: "03", title: "Complete Tasks", desc: "Follow, share, create content, or engage with our community partners." },
  { num: "04", title: "Earn Rewards", desc: "Receive your crypto rewards directly after verification. Simple." },
];

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    gradient: "from-slate-600 to-slate-700",
    features: ["3 campaigns/month", "Basic social campaigns", "Community support", "Standard payouts"],
    popular: false,
  },
  {
    id: "basic",
    name: "Basic",
    price: "$9.99",
    period: "/ month",
    gradient: "from-brand-500 to-brand-700",
    features: ["10 campaigns/month", "Social & content campaigns", "Priority support", "Campaign history", "Discord access"],
    popular: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$24.99",
    period: "/ month",
    gradient: "from-violet-500 to-purple-700",
    features: ["Unlimited campaigns", "All campaign types", "DeFi access", "24/7 support", "Advanced analytics", "Early access"],
    popular: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: "$49.99",
    period: "/ month",
    gradient: "from-pink-500 to-rose-700",
    features: ["Everything in Pro", "Exclusive elite campaigns", "2x reward multiplier", "Personal manager", "Custom campaigns", "API access"],
    popular: false,
  },
];

const faqs = [
  { q: "How do I get paid?", a: "Rewards are paid in USDT or specified crypto directly to your registered wallet after task verification." },
  { q: "Is it really free to start?", a: "Yes! Our Free plan lets you join basic campaigns with no credit card required." },
  { q: "How long does verification take?", a: "Most tasks are verified within 24-48 hours. Social tasks are often instant." },
  { q: "Can I upgrade my plan anytime?", a: "Absolutely. You can upgrade or downgrade your plan at any time from your dashboard." },
  { q: "What social platforms are supported?", a: "Twitter/X, Discord, Telegram, YouTube, and more platforms are supported." },
  { q: "Is my personal data safe?", a: "We follow strict data protection standards. Your data is encrypted and never sold to third parties." },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Megaphone(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m3 11 19-9-9 19-2-8-8-2z" />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-surface-900 overflow-x-hidden">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
        {/* Background effects */}
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-accent-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Animated grid */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative max-w-5xl mx-auto text-center animate-fade-up">
          {/* Label */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-8">
            <Zap size={14} fill="currentColor" />
            The #1 Web3 Creator Rewards Platform
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-none tracking-tight mb-6">
            Earn Crypto by{" "}
            <span className="gradient-text">Sharing</span>
            <br className="hidden sm:block" />
            {" "}& Creating
          </h1>

          <p className="text-lg sm:text-xl text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed">
            Join <strong className="text-white/80">Share Insider</strong> — complete social tasks, engage with Web3 communities, and earn real crypto rewards. Start for free today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/register"
              className="btn-primary px-8 py-4 text-base gap-2 animate-glow"
            >
              Get Started Free
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/login"
              className="btn-secondary px-8 py-4 text-base"
            >
              View Campaigns →
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/40">
            <div className="flex items-center gap-2">
              <Users size={14} />
              <span><strong className="text-white/70">50,000+</strong> active members</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-2">
              <Trophy size={14} />
              <span><strong className="text-white/70">$2.4M+</strong> in rewards paid</span>
            </div>
            <div className="hidden sm:block w-1 h-1 rounded-full bg-white/20" />
            <div className="flex items-center gap-2">
              <Star size={14} fill="currentColor" className="text-yellow-400" />
              <span><strong className="text-white/70">4.9/5</strong> rating</span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-white/30">
          <ChevronDown size={22} />
        </div>
      </section>

      {/* ── PLATFORM TYPES ── */}
      <section className="py-8 border-y border-white/[0.04] bg-surface-800/30">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-8 text-white/30 text-sm font-medium">
            {[
              { icon: Twitter, label: "Twitter / X" },
              { icon: MessageCircle, label: "Discord" },
              { icon: MessageCircle, label: "Telegram" },
              { icon: Youtube, label: "YouTube" },
              { icon: Globe, label: "Web3 DeFi" },
              { icon: Zap, label: "Referrals" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 hover:text-white/60 transition-colors">
                <Icon size={16} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Platform Features
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Everything you need to{" "}
              <span className="gradient-text">earn more</span>
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              Share Insider gives you all the tools to discover, complete, and get rewarded for campaigns.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="glass-card rounded-2xl p-6 hover:border-brand-500/25 transition-all duration-300 hover:-translate-y-1 group">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform duration-200`}>
                  <f.icon size={22} className="text-white" />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="py-24 px-4 bg-surface-800/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-400 text-xs font-semibold uppercase tracking-wider mb-4">
              How It Works
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Start earning in{" "}
              <span className="gradient-text">4 simple steps</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {steps.map((step, i) => (
              <div key={step.num} className="relative glass-card rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-brand-500/20 to-accent-500/10 border border-brand-500/20 flex items-center justify-center">
                    <span className="text-brand-400 font-black text-sm">{step.num}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1.5">{step.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 text-brand-500/40 z-10">
                    <ArrowRight size={16} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLANS ── */}
      <section id="plans" className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
              Membership Plans
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Choose your{" "}
              <span className="gradient-text">earning level</span>
            </h2>
            <p className="text-white/50 text-lg max-w-xl mx-auto">
              Higher plans unlock exclusive campaigns with bigger rewards.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className={`relative glass-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                  plan.popular ? "border-brand-500/40 shadow-[0_0_30px_rgba(99,102,241,0.2)]" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold text-white bg-gradient-to-r from-brand-500 to-violet-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4`}>
                  <Star size={18} className="text-white" fill="white" />
                </div>

                <h3 className="text-white font-bold text-xl mb-1">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-5">
                  <span className="text-3xl font-black text-white">{plan.price}</span>
                  <span className="text-white/40 text-sm mb-0.5">{plan.period}</span>
                </div>

                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/65">
                      <CheckCircle size={14} className="text-brand-400 shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`block text-center py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    plan.popular
                      ? "bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
                      : "bg-white/5 border border-white/10 text-white/70 hover:bg-white/8 hover:border-brand-500/30"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS BANNER ── */}
      <section className="py-16 px-4 bg-gradient-to-r from-brand-600/20 via-violet-600/20 to-accent-600/20 border-y border-white/[0.05]">
        <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {[
            { value: "50K+", label: "Active Members" },
            { value: "$2.4M+", label: "Rewards Paid" },
            { value: "200+", label: "Campaigns Run" },
            { value: "99.9%", label: "Uptime" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl sm:text-4xl font-black gradient-text mb-1">{stat.value}</div>
              <div className="text-white/50 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FAQ ── */}
      <section id="faq" className="py-24 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-4">
              FAQ
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Frequently asked{" "}
              <span className="gradient-text">questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="glass-card rounded-2xl p-5 group">
                <summary className="flex items-center justify-between cursor-pointer text-white font-medium list-none">
                  {faq.q}
                  <ChevronDown
                    size={16}
                    className="text-white/40 transition-transform group-open:rotate-180 shrink-0"
                  />
                </summary>
                <p className="mt-3 text-white/55 text-sm leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative glass-card rounded-3xl p-12 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 to-accent-500/5 pointer-events-none" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-brand-500/50 to-transparent" />

            <div className="relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(99,102,241,0.4)] animate-glow">
                <Zap size={28} className="text-white" fill="white" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to start earning?
              </h2>
              <p className="text-white/55 text-lg mb-8 max-w-lg mx-auto">
                Join over 50,000 creators who are already earning with Share Insider. It&apos;s free to start.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/register" className="btn-primary px-8 py-4 text-base">
                  Create Free Account →
                </Link>
                <Link href="/login" className="btn-secondary px-8 py-4 text-base">
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.05] py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
              <Zap size={14} className="text-white" fill="white" />
            </div>
            <span className="text-base font-bold gradient-text">Share Insider</span>
          </div>
          <p className="text-white/30 text-sm text-center">
            © 2026 Share Insider. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-white/40 text-sm">
            <a href="#" className="hover:text-white/70 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/70 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/70 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
