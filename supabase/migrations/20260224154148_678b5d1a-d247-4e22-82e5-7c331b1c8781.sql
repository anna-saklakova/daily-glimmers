
-- Create important activity logs table
CREATE TABLE public.important_activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  user_email TEXT NOT NULL,
  user_ip TEXT,
  action_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Enable RLS
ALTER TABLE public.important_activity_logs ENABLE ROW LEVEL SECURITY;

-- Only allow authenticated users to INSERT their own logs
CREATE POLICY "Users can insert own activity logs"
ON public.important_activity_logs
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

-- No SELECT/UPDATE/DELETE policies for regular users
-- Logs are viewable only via Lovable Cloud backend dashboard

-- Index for fast queries by user and time
CREATE INDEX idx_activity_logs_user_id ON public.important_activity_logs(user_id);
CREATE INDEX idx_activity_logs_created_at ON public.important_activity_logs(created_at DESC);
CREATE INDEX idx_activity_logs_action ON public.important_activity_logs(action_name);
