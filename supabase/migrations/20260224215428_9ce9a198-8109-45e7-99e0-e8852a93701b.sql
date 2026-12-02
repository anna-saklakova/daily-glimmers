-- Explicitly deny updates/deletes on activity logs for authenticated users
-- (table remains INSERT-only)
DROP POLICY IF EXISTS "Deny activity log updates" ON public.important_activity_logs;
DROP POLICY IF EXISTS "Deny activity log deletes" ON public.important_activity_logs;

CREATE POLICY "Deny activity log updates"
ON public.important_activity_logs
FOR UPDATE
TO authenticated
USING (false)
WITH CHECK (false);

CREATE POLICY "Deny activity log deletes"
ON public.important_activity_logs
FOR DELETE
TO authenticated
USING (false);