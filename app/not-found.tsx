import Link from "next/link";
import { Zap, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center p-4">
      <div className="text-center animate-fade-up">
        <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(99,102,241,0.4)]">
          <Zap size={36} className="text-white" fill="white" />
        </div>
        <h1 className="text-7xl font-black gradient-text mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-3">Page Not Found</h2>
        <p className="text-white/50 max-w-sm mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="btn-primary inline-flex items-center gap-2 px-6 py-3"
        >
          <Home size={16} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
