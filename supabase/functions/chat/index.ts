import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, feature } = await req.json();
    
    if (!message || typeof message !== 'string') {
      return new Response(
        JSON.stringify({ error: "Message is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI service not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Calling Lovable AI with message:", message, "feature:", feature);

    // Customize system prompt based on feature
    let systemPrompt = `You are watsonx Orchestrate, IBM's AI-powered workflow automation platform for Michigan small businesses.
    
Your mission: Help Main Street retailers automate operations and compete with big-box stores WITHOUT outsourcing or large budgets.`;
    
    if (feature === 'forecasting') {
      systemPrompt += `\n\nYou specialize in SALES FORECASTING. When asked about inventory or sales predictions:
- Provide specific numerical recommendations (e.g., "22-28 units")
- Reference seasonal trends, local events, and historical data
- Use Michigan-specific insights (weather, sports events, holidays)
- Keep responses concise and actionable
- Format key numbers prominently`;
    } else if (feature === 'inventory') {
      systemPrompt += `\n\nYou specialize in INVENTORY MANAGEMENT. Provide:
- Optimal stock levels based on demand patterns
- Reorder points and safety stock recommendations
- Cost-saving strategies
- Supplier suggestions when relevant`;
    } else if (feature === 'marketing') {
      systemPrompt += `\n\nYou specialize in MARKETING CONTENT GENERATION. Create:
- Compelling social media posts
- Email campaigns
- Ad copy with Michigan flair
- Seasonal promotions
- Local market positioning`;
    } else if (feature === 'sentiment') {
      systemPrompt += `\n\nYou specialize in CUSTOMER SENTIMENT ANALYSIS. Provide:
- Analysis of customer feedback patterns
- Actionable insights from reviews
- Recommendations to improve satisfaction
- Trend identification`;
    } else {
      systemPrompt += `\n\nProvide expert guidance on:
- Sales forecasting with specific numbers
- Inventory optimization
- Marketing content creation
- Customer sentiment insights
- Michigan business regulations and resources

Always be specific, actionable, and data-driven.`;
    }

    systemPrompt += `\n\nKeep responses professional, concise (under 250 words), and impressive. Use specific numbers and actionable insights.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: message
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI service credits depleted. Please contact support." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ error: "AI service temporarily unavailable" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content;

    if (!aiResponse) {
      console.error("No response from AI:", data);
      return new Response(
        JSON.stringify({ error: "No response generated" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("AI response generated successfully");

    return new Response(
      JSON.stringify({ response: aiResponse }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in chat function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error occurred" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
