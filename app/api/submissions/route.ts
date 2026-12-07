import { NextRequest, NextResponse } from "next/server";
import { isMexAuthorized } from "@/lib/mex-auth";
import { getSupabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  if (!isMexAuthorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { data, error } = await getSupabaseAdmin().from("mex_submissions")
    .select("*").order("created_at", { ascending: false }).limit(100);
  if (error) return NextResponse.json({ error: "Could not load submissions" }, { status: 500 });
  return NextResponse.json({ submissions: data });
}

export async function POST(request: NextRequest) {
  if (!isMexAuthorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { payload, mode = "manual", intervalUs, externalUserId, authorized = false } = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json({ error: "payload must be a JSON object" }, { status: 400 });
    }
    if (!["manual", "after_seconds", "after_minutes", "custom_interval"].includes(mode)) {
      return NextResponse.json({ error: "Unsupported mode" }, { status: 400 });
    }
    const automatic = mode !== "manual";
    if (automatic && authorized !== true) {
      return NextResponse.json({ error: "Explicit authorization is required for automatic scheduling" }, { status: 403 });
    }
    const interval = Number(intervalUs ?? (mode === "after_minutes" ? 60_000_000 : 10_000_000));
    if (automatic && (!Number.isSafeInteger(interval) || interval < 1_000_000)) {
      return NextResponse.json({ error: "Minimum interval is one second" }, { status: 400 });
    }
    const dueAt = automatic ? new Date(Date.now() + Math.ceil(interval / 1000)).toISOString() : null;
    const db = getSupabaseAdmin();
    const { data, error } = await db.from("mex_submissions").insert({
      external_user_id: externalUserId ?? null, payload, mode,
      interval_us: automatic ? interval : null,
      authorized: automatic, status: automatic ? "scheduled" : "pending_approval", due_at: dueAt,
    }).select("*").single();
    if (error) throw error;
    await db.from("mex_activity_logs").insert({
      submission_id: data.id,
      event: automatic ? "submission_scheduled" : "approval_required",
      details: { mode, intervalUs: automatic ? interval : null },
    });
    return NextResponse.json({
      submission: data,
      note: "This endpoint queues internal records only. No external action is executed.",
    }, { status: 201 });
  } catch (error) {
    console.error("MEX submission error:", error);
    return NextResponse.json({ error: "Could not create submission" }, { status: 500 });
  }
}
