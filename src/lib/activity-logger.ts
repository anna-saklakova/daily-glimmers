import { supabase } from "@/integrations/supabase/client";

type ActivityAction = string;

interface LogActivityOptions {
  actionName: ActivityAction;
  metadata?: Record<string, unknown>;
}

/**
 * Logs an important user action asynchronously (fire-and-forget).
 * Does not block UI or throw errors to the caller.
 */
export function logActivity({ actionName, metadata = {} }: LogActivityOptions) {
  // Fire-and-forget: run async without awaiting
  (async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) return;

      // We don't have access to user IP on the client side,
      // so we leave it null (can be captured via edge function if needed later)
      await (supabase.from("important_activity_logs") as any).insert({
        user_id: session.user.id,
        action_name: actionName,
        metadata,
      });
    } catch (e) {
      // Silently fail — logging should never break the app
      console.warn("[activity-logger] Failed to log activity:", e);
    }
  })();
}
