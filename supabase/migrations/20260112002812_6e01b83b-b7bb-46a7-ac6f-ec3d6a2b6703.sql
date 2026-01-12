-- Create journal entries table
CREATE TABLE public.journal_entries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  date DATE NOT NULL,
  content TEXT NOT NULL,
  photos TEXT[] DEFAULT '{}',
  social_links JSONB DEFAULT '[]',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS (but allow all operations for now since no auth)
ALTER TABLE public.journal_entries ENABLE ROW LEVEL SECURITY;

-- Create permissive policies for now (no auth required)
CREATE POLICY "Allow all reads" ON public.journal_entries FOR SELECT USING (true);
CREATE POLICY "Allow all inserts" ON public.journal_entries FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow all updates" ON public.journal_entries FOR UPDATE USING (true);
CREATE POLICY "Allow all deletes" ON public.journal_entries FOR DELETE USING (true);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_journal_entries_updated_at
  BEFORE UPDATE ON public.journal_entries
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();