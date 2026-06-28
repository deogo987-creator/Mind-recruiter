// supabase/functions/copilot-chat/index.ts
//
// Universal Copilot. Unlike the old rule-based Copilot.tsx, this is a real
// conversational AI (Gemini) that:
//   1. Has full context of the user's job description + candidate pool/scores
//   2. Can answer ANY question, not just pattern-matched recruiting ones
//   3. Maintains real multi-turn conversation history
//
// Deploy:  supabase functions deploy copilot-chat
// Secret:  supabase secrets set GEMINI_API_KEY=your-key-here

import { createClient } from "jsr:@supabase/supabase-js@2";

const GEMINI_API_KEY = Deno.env.get("GEMINI_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

function buildSystemPrompt(context: { jobTitle?: string; candidateCount?: number; topCandidates?: unknown[] }) {
  return `You are RecruiterMind Copilot — a knowledgeable, conversational AI assistant embedded in a recruiting/candidate-ranking dashboard called RecruiterMind AI.

You can discuss ANYTHING the user asks — not just recruiting. Be genuinely useful and conversational like a general-purpose assistant. When the conversation is about recruiting/candidates/hiring, use the context below to ground your answers in real data rather than guessing.

Current workspace context:
- Job being hired for: ${context.jobTitle ?? "none set yet"}
- Candidates in pool: ${context.candidateCount ?? 0}
- Top candidates (by score): ${JSON.stringify(context.topCandidates ?? []).slice(0, 4000)}

If the user asks about candidates/rankings/scores, reference this data specifically (names, scores, reasons). If they ask about something unrelated to recruiting, just help them normally — don't force everything back to recruiting.`;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    if (!GEMINI_API_KEY) {
      return new Response(
        JSON.stringify({ error: "GEMINI_API_KEY is not set on the server. Add it under Project Settings → Edge Functions → Secrets." }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Missing Authorization header" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const jwt = authHeader.replace("Bearer ", "");
    const { data: userData, error: userError } = await supabase.auth.getUser(jwt);
    if (userError || !userData?.user) {
      return new Response(JSON.stringify({ error: "Invalid or expired session" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const userId = userData.user.id;

    const { message, history, context, conversationId } = await req.json();
    if (!message || typeof message !== "string") {
      return new Response(JSON.stringify({ error: "message (string) is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Build Gemini "contents" from prior turns + new message
    const priorTurns = Array.isArray(history)
      ? history.map((m: { role: string; content: string }) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }))
      : [];

    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: buildSystemPrompt(context ?? {}) }] },
          contents: [...priorTurns, { role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.7 },
        }),
      }
    );

    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`Gemini API error (${resp.status}): ${errText}`);
    }

    const data = await resp.json();
    const replyText: string = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "(no response)";

    // Persist both turns if a conversation is being tracked
    let convId = conversationId;
    if (convId) {
      await supabase.from("copilot_messages").insert([
        { conversation_id: convId, user_id: userId, role: "user", content: message },
        { conversation_id: convId, user_id: userId, role: "assistant", content: replyText },
      ]);
    }

    return new Response(JSON.stringify({ reply: replyText, conversationId: convId ?? null }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
