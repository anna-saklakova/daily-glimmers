CREATE POLICY "Deny activity log reads"
ON public.important_activity_logs
FOR SELECT
USING (false);