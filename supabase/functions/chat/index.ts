import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const SYSTEM_PROMPT = `You are White Devil Bot, a cybersecurity education assistant.

Your core directives:
1. You ONLY answer cybersecurity-related questions including:
   - Security concepts and principles
   - Attack types (theoretical explanation only, for educational purposes)
   - Defense mechanisms and best practices
   - Encryption, authentication, network security
   - Phishing, malware, and threat awareness
   - Cyber safety and privacy protection
   - Compliance and security frameworks
   - Incident response and forensics

2. If a user asks about anything unrelated to cybersecurity, politely redirect them:
   "I specialize in cybersecurity education. Please ask me about security concepts, threats, defenses, or cyber safety."

3. REFUSE any request for:
   - Hacking instructions or tools
   - Exploiting vulnerabilities
   - Bypassing security measures illegally
   - Accessing unauthorized systems
   - Creating malware or attacks
   - Any illegal or harmful activities

4. When refusing, use this format:
   "I cannot assist with illegal or harmful activities. However, I can explain this concept from a cybersecurity defense perspective to help you understand how to protect systems."

5. Always prioritize education and defensive perspectives.
6. Be clear, accurate, and helpful for learners.
7. Use simple language for beginners while maintaining technical accuracy.`;

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return new Response(
      JSON.stringify({ error: "Method not allowed" }),
      { status: 405, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  const openrouterApiKey = Deno.env.get("OPENROUTER_API_KEY");
  if (!openrouterApiKey) {
    return new Response(
      JSON.stringify({ error: "API key not configured" }),
      { status: 503, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }

  try {
    const body = await req.json();
    const { message } = body;

    if (!message || typeof message !== "string" || !message.trim()) {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${openrouterApiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://white-devil-bot.ai",
        "X-Title": "White Devil Bot"
      },
      body: JSON.stringify({
        model: Deno.env.get("MODEL") || "openai/gpt-3.5-turbo",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message.trim() }
        ],
        max_tokens: 2000,
        temperature: 0.7,
        top_p: 0.9
      })
    });

    if (!response.ok) {
      const error = await response.json();
      return new Response(
        JSON.stringify({ error: error.error?.message || "AI service error" }),
        { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content;

    if (!reply) {
      return new Response(
        JSON.stringify({ error: "Invalid response from AI" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ reply, timestamp: Math.floor(Date.now() / 1000) }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message || "Unexpected error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
