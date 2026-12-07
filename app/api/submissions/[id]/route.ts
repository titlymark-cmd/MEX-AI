import { NextRequest, NextResponse } from "next/server";
import { isMexAuthorized } from "@/lib/mex-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  if (!isMexAuthorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await context.params;
  const { action } = await request.json();
  if (!["approve", "cancel"].includes(action)) {
    return NextResponse.json({ error: "action must be approve or cancel" }, { status: 400 });
  }
  const now = new Date().toISOString();
  const update = action === "approve"
    ? { status: "submitted", authorized: true, approved_at: now, submitted_at: now, updated_at: now }
    : { status: "cancelled", updated_at: now };
  let query = getSupabaseAdmin().from("mex_submissions").update(update).eq("id", id);
  query = action === "approve"
    ? query.eq("status", "pending_approval")
    : query.in("status", ["pending_approval", "scheduled"]);
  const { data, error } = await query.select("*").maybeSingle();
  if (error) return NextResponse.json({ error: "Could not update submission" }, { status: 500 });
  if (!data) return NextResponse.json({ error: "Submission is not in an eligible state" }, { status: 409 });
  await getSupabaseAdmin().from("mex_activity_logs").insert({
    submission_id: id,
    event: action === "approve" ? "approved_and_recorded" : "cancelled",
    details: {},
  });
  return NextResponse.json({
    submission: data,
    note: action === "approve" ? "Approval recorded internally; no external action is executed." : undefined,
  });
}
