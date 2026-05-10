import { NextRequest, NextResponse } from "next/server";
import { joinCampaign, getUserById, getCampaignById } from "@/lib/store";
import { verifyToken, getTokenFromCookies } from "@/lib/auth";
import { canAccessCampaign } from "@/lib/utils";

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const token = getTokenFromCookies(req.headers.get("cookie"));
  if (!token) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const payload = await verifyToken(token);
  if (!payload) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  const user = getUserById(payload.userId);
  const campaign = getCampaignById(params.id);

  if (!user || !campaign) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  if (!canAccessCampaign(user.plan, campaign.requiredPlan)) {
    return NextResponse.json(
      { error: `This campaign requires ${campaign.requiredPlan} plan or higher` },
      { status: 403 }
    );
  }

  if (campaign.status !== "active") {
    return NextResponse.json({ error: "Campaign is not active" }, { status: 400 });
  }

  const ok = joinCampaign(user.id, params.id);
  if (!ok) {
    return NextResponse.json({ error: "Already joined this campaign" }, { status: 400 });
  }

  return NextResponse.json({ success: true, message: "Successfully joined campaign!" });
}
