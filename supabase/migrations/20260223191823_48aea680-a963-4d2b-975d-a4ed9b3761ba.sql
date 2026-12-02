
-- Create glimmers table
CREATE TABLE public.glimmers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  tag TEXT NOT NULL CHECK (tag IN ('sport', 'relationships', 'hobby', 'work', 'nutrition', 'housework')),
  date DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.glimmers ENABLE ROW LEVEL SECURITY;

-- Users can only see their own glimmers
CREATE POLICY "Users can view own glimmers"
  ON public.glimmers FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Users can insert their own glimmers
CREATE POLICY "Users can insert own glimmers"
  ON public.glimmers FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Users can delete their own glimmers
CREATE POLICY "Users can delete own glimmers"
  ON public.glimmers FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- Index for faster queries
CREATE INDEX idx_glimmers_user_date ON public.glimmers(user_id, date);
