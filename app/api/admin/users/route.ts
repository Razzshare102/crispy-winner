import { NextRequest, NextResponse } from "next/server";
import { getUsers } from "@/lib/store";
import { verifyToken, getTokenFromCookies } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const token = getTokenFromCookies(req.headers.get("cookie"));
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload || payload.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const users = getUsers().map((u) => ({
    id: u.id,
    email: u.email,
    name: u.name,
    role: u.role,
    plan: u.plan,
    joinedAt: u.joinedAt,
    completedCampaigns: u.completedCampaigns.length,
  }));

  return NextResponse.json({ users });
}
