import { NextRequest, NextResponse } from "next/server";
import { markNotificationsRead } from "@/lib/store";
import { verifyToken, getTokenFromCookies } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const token = getTokenFromCookies(req.headers.get("cookie"));
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  markNotificationsRead(payload.userId);
  return NextResponse.json({ success: true });
}
