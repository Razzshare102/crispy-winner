import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  hover?: boolean;
}

export default function Card({ children, className, glow, hover }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        "bg-surface-700/80 border border-white/[0.06]",
        "backdrop-blur-sm",
        glow && "shadow-[0_0_30px_rgba(99,102,241,0.1)]",
        hover && "transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/25 hover:shadow-[0_8px_30px_rgba(0,0,0,0.4),0_0_20px_rgba(99,102,241,0.08)]",
        className
      )}
    >
      {children}
    </div>
  );
}
