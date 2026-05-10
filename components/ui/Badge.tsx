import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "purple" | "green" | "yellow" | "pink" | "blue" | "red";
  className?: string;
}

const variants = {
  purple: "bg-brand-500/15 text-brand-400 border border-brand-500/25",
  green: "bg-green-500/12 text-green-400 border border-green-500/20",
  yellow: "bg-yellow-500/12 text-yellow-400 border border-yellow-500/20",
  pink: "bg-pink-500/12 text-pink-400 border border-pink-500/20",
  blue: "bg-sky-500/12 text-sky-400 border border-sky-500/20",
  red: "bg-red-500/12 text-red-400 border border-red-500/20",
};

export default function Badge({ children, variant = "purple", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
