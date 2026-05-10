import { NextRequest, NextResponse } from "next/server";
import { getCampaigns, createCampaign } from "@/lib/store";
import { verifyToken, getTokenFromCookies } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const token = getTokenFromCookies(req.headers.get("cookie"));
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  const campaigns = getCampaigns();
  return NextResponse.json({ campaigns });
}

export async function POST(req: NextRequest) {
  const token = getTokenFromCookies(req.headers.get("cookie"));
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload || payload.role !== "admin") {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }

  const data = await req.json();
  const campaign = createCampaign(data);
  return NextResponse.json({ campaign }, { status: 201 });
}
