
-- Drop the existing restrictive INSERT policy
DROP POLICY IF EXISTS "Users can insert own activity logs" ON public.important_activity_logs;

-- Create a permissive INSERT-only policy for authenticated users
CREATE POLICY "Users can insert own activity logs"
ON public.important_activity_logs
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);
