import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const ALLOWED_ORIGINS = [
  "https://daily-glimmers.lovable.app",
  "https://id-preview--2d8d10f2-0a6b-4fb5-b815-20b48e40615a.lovable.app",
];

function getCorsHeaders(req: Request) {
  const origin = req.headers.get("origin") || "";
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
  };
}

Deno.serve(async (req) => {
  const corsHeaders = getCorsHeaders(req);

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabaseAnonKey = Deno.env.get("SUPABASE_ANON_KEY")!;

    // User client to get user info
    const supabaseUser = createClient(supabaseUrl, supabaseAnonKey, {
      global: { headers: { Authorization: authHeader } },
    });

    const {
      data: { user },
      error: userError,
    } = await supabaseUser.auth.getUser();
    if (userError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Parse body
    const body = await req.json();
    const { termsText, privacyText, userAgent } = body;

    // Get IP from headers
    const userIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-real-ip") ||
      "unknown";

    // Admin client for logging and updating metadata
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

    // Deduplication: check if consent already logged with same terms version
    const { data: existing } = await supabaseAdmin
      .from("important_activity_logs")
      .select("id, metadata")
      .eq("user_id", user.id)
      .eq("action_name", "terms_consent_given")
      .order("created_at", { ascending: false })
      .limit(1);

    const lastVersion = existing?.[0]?.metadata?.terms_version;
    const currentTermsVersion = "1.0_Feb2026";
    const currentPrivacyVersion = "1.0_Feb2026";

    if (existing && existing.length > 0 && lastVersion === currentTermsVersion) {
      // Same version already logged – skip, just ensure metadata flag
      await supabaseAdmin.auth.admin.updateUserById(user.id, {
        user_metadata: {
          terms_consent_given: true,
          terms_consent_logged: true,
        },
      });
      return new Response(JSON.stringify({ success: true, deduplicated: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Log consent to important_activity_logs
    const { error: logError } = await supabaseAdmin
      .from("important_activity_logs")
      .insert({
        user_id: user.id,
        action_name: "terms_consent_given",
        user_ip: userIp,
        metadata: {
          email: user.email,
          user_agent: userAgent,
          consent_timestamp: new Date().toISOString(),
          terms_of_service_text: termsText,
          privacy_policy_text: privacyText,
          terms_version: currentTermsVersion,
          privacy_version: currentPrivacyVersion,
        },
      });

    if (logError) {
      console.error("Failed to log consent:", logError);
      return new Response(JSON.stringify({ error: "Failed to process request" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Update user metadata to mark consent given and logged
    const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(user.id, {
      user_metadata: {
        terms_consent_given: true,
        terms_consent_at: new Date().toISOString(),
        terms_consent_logged: true,
      },
    });

    if (updateError) {
      console.error("Failed to update user metadata:", updateError);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Error in log-consent:", err);
    return new Response(JSON.stringify({ error: "Unable to process request" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
