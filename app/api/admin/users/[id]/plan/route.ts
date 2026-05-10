import { NextRequest, NextResponse } from "next/server";
import { updateUserPlan } from "@/lib/store";
import { verifyToken, getTokenFromCookies } from "@/lib/auth";
import { User } from "@/lib/types";

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const token = getTokenFromCookies(req.headers.get("cookie"));
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload || payload.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const { plan } = await req.json();
  const validPlans: User["plan"][] = ["free", "basic", "pro", "elite"];

  if (!validPlans.includes(plan)) {
    return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
  }

  const user = updateUserPlan(params.id, plan);
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

  return NextResponse.json({ success: true, user: { id: user.id, email: user.email, plan: user.plan } });
}
