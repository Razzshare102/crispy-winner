import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Share Insider — Web3 Creator Rewards Platform",
  description:
    "Join campaigns, complete social tasks, and earn crypto rewards. The premier Web3 creator platform for earning real rewards.",
  keywords: ["web3", "crypto", "rewards", "campaigns", "creator platform", "earn crypto"],
  openGraph: {
    title: "Share Insider — Web3 Creator Rewards Platform",
    description: "Join campaigns, complete social tasks, and earn crypto rewards.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-surface-900 text-white antialiased">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#1a1a2e",
              color: "#fff",
              border: "1px solid rgba(99,102,241,0.2)",
              borderRadius: "12px",
              fontSize: "14px",
            },
            success: {
              iconTheme: { primary: "#6366f1", secondary: "#fff" },
            },
            error: {
              iconTheme: { primary: "#f87171", secondary: "#fff" },
            },
          }}
        />
      </body>
    </html>
  );
}
