
DROP POLICY IF EXISTS "Users can update own glimmers" ON public.glimmers;

CREATE POLICY "Users can update own glimmers"
ON public.glimmers
FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);
