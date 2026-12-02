-- Preserve legal audit logs even when auth users are deleted.
-- Remove FK cascade from logs -> auth.users so user deletion does not delete logs.
ALTER TABLE public.important_activity_logs
DROP CONSTRAINT IF EXISTS important_activity_logs_user_id_fkey;