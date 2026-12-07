import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { isMexAuthorized } from "@/lib/mex-auth";
import { supabaseAdmin } from "@/lib/supabase-admin";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isMexAuthorized(request)) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const { message, conversationId, externalUserId } = await request.json();
    if (typeof message !== "string" || !message.trim()) {
      return NextResponse.json({ error: "message is required" }, { status: 400 });
    }
    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({ error: "AI provider is not configured" }, { status: 503 });
    }

    let conversation = null;
    if (conversationId) {
      const { data, error } = await supabaseAdmin.from("mex_conversations")
        .select("id").eq("id", conversationId).maybeSingle();
      if (error) throw error;
      if (!data) return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
      conversation = data;
    } else {
      const { data, error } = await supabaseAdmin.from("mex_conversations")
        .insert({ external_user_id: externalUserId ?? null }).select("id").single();
      if (error) throw error;
      conversation = data;
    }

    const { data: history, error: historyError } = await supabaseAdmin.from("mex_messages")
      .select("role, content").eq("conversation_id", conversation.id)
      .order("created_at", { ascending: true }).limit(20);
    if (historyError) throw historyError;

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      messages: [
        { role: "system", content: "You are MEX, a helpful and safety-conscious AI assistant. Never claim to perform external actions unless a connected tool confirms success. Ask for approval before consequential actions." },
        ...(history ?? []).map((item) => ({ role: item.role as "user" | "assistant" | "system", content: item.content })),
        { role: "user", content: message.trim() },
      ],
    });
    const answer = completion.choices[0]?.message?.content ?? "I could not generate a response.";

    const { error: userSaveError } = await supabaseAdmin.from("mex_messages")
      .insert({ conversation_id: conversation.id, role: "user", content: message.trim() });
    if (userSaveError) throw userSaveError;
    const { error: assistantSaveError } = await supabaseAdmin.from("mex_messages")
      .insert({ conversation_id: conversation.id, role: "assistant", content: answer });
    if (assistantSaveError) throw assistantSaveError;

    await supabaseAdmin.from("mex_conversations")
      .update({ updated_at: new Date().toISOString() }).eq("id", conversation.id);

    return NextResponse.json({ conversationId: conversation.id, answer });
  } catch (error) {
    console.error("MEX chat error:", error);
    return NextResponse.json({ error: "Chat request failed" }, { status: 500 });
  }
}
