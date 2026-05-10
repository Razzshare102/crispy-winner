"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Zap, Mail, Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck, CheckCircle } from "lucide-react";
import toast from "react-hot-toast";

const perks = [
  "Access 200+ active campaigns",
  "Earn real crypto rewards",
  "Free to start — no credit card",
  "Join 50,000+ members worldwide",
];

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Enter a valid email";
    if (!form.password) errs.password = "Password is required";
    else if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (form.password !== form.confirm) errs.confirm = "Passwords do not match";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Registration failed");
        return;
      }
      toast.success(`Welcome to Share Insider, ${data.user.name}! 🚀`);
      router.push("/dashboard");
      router.refresh();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const strength = () => {
    const p = form.password;
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6) s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };

  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong", "Very Strong"];
  const strengthColor = ["", "bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500", "bg-emerald-500"];
  const pw = strength();

  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-brand-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-56 h-56 bg-accent-500/8 rounded-full blur-3xl pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="w-full max-w-4xl animate-fade-up grid md:grid-cols-2 gap-8 items-center">
        {/* Left panel — perks */}
        <div className="hidden md:block">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-8 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.4)] group-hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-all">
              <Zap size={20} className="text-white" fill="white" />
            </div>
            <span className="text-2xl font-bold gradient-text">Share Insider</span>
          </Link>

          <h2 className="text-3xl font-bold text-white mb-3 leading-tight">
            Start earning crypto
            <br />
            <span className="gradient-text">in minutes</span>
          </h2>
          <p className="text-white/50 text-base mb-8 leading-relaxed">
            Join the fastest-growing Web3 creator rewards platform. Complete tasks, grow your network, and get paid in crypto.
          </p>

          <ul className="space-y-3">
            {perks.map((p) => (
              <li key={p} className="flex items-center gap-3 text-white/70 text-sm">
                <div className="w-6 h-6 rounded-full bg-brand-500/15 border border-brand-500/25 flex items-center justify-center shrink-0">
                  <CheckCircle size={13} className="text-brand-400" />
                </div>
                {p}
              </li>
            ))}
          </ul>
        </div>

        {/* Right panel — form */}
        <div>
          {/* Mobile logo */}
          <div className="md:hidden text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center">
                <Zap size={18} className="text-white" fill="white" />
              </div>
              <span className="text-xl font-bold gradient-text">Share Insider</span>
            </Link>
          </div>

          <div className="glass-card rounded-2xl p-7">
            <h1 className="text-xl font-bold text-white mb-1">Create your account</h1>
            <p className="text-white/45 text-sm mb-6">Free forever. No credit card required.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-white/70">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="text"
                    placeholder="Alex Johnson"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={`input-dark pl-10 ${errors.name ? "border-red-500/50" : ""}`}
                  />
                </div>
                {errors.name && <p className="text-xs text-red-400">{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-white/70">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={`input-dark pl-10 ${errors.email ? "border-red-500/50" : ""}`}
                  />
                </div>
                {errors.email && <p className="text-xs text-red-400">{errors.email}</p>}
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-white/70">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className={`input-dark pl-10 pr-10 ${errors.password ? "border-red-500/50" : ""}`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {/* Strength meter */}
                {form.password && (
                  <div className="space-y-1">
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-all duration-200 ${
                            i <= pw ? strengthColor[pw] : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-white/40">{strengthLabel[pw]}</p>
                  </div>
                )}
                {errors.password && <p className="text-xs text-red-400">{errors.password}</p>}
              </div>

              {/* Confirm */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-white/70">Confirm Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30" />
                  <input
                    type="password"
                    placeholder="Re-enter password"
                    value={form.confirm}
                    onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                    className={`input-dark pl-10 ${errors.confirm ? "border-red-500/50" : ""}`}
                  />
                  {form.confirm && form.password === form.confirm && (
                    <CheckCircle size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-green-400" />
                  )}
                </div>
                {errors.confirm && <p className="text-xs text-red-400">{errors.confirm}</p>}
              </div>

              <p className="text-xs text-white/35">
                By signing up you agree to our{" "}
                <a href="#" className="text-brand-400 hover:underline">Terms of Service</a>{" "}
                and{" "}
                <a href="#" className="text-brand-400 hover:underline">Privacy Policy</a>.
              </p>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3.5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account…
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Create Free Account <ArrowRight size={16} />
                  </span>
                )}
              </button>
            </form>

            <div className="mt-5 pt-5 border-t border-white/[0.06] flex items-center justify-center gap-1.5 text-sm">
              <span className="text-white/40">Already have an account?</span>
              <Link href="/login" className="text-brand-400 font-medium hover:text-brand-300 transition-colors">
                Sign in
              </Link>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 text-white/25 text-xs">
            <ShieldCheck size={13} />
            <span>Your data is encrypted and never shared</span>
          </div>
        </div>
      </div>
    </div>
  );
}
