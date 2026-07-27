-- Create the contact_messages table
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name text NOT NULL,
  last_name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow anyone (even anonymous users) to insert a message (since it's a public contact form)
CREATE POLICY "Anyone can insert contact messages"
  ON public.contact_messages
  FOR INSERT
  WITH CHECK (true);

-- Allow admins to view messages (we'll manage this by only letting the service role read them in the backend)
-- We don't need a select policy for anon because the backend will use the Supabase Admin key if needed, 
-- or we can just allow authenticated users to read and filter in the app.
-- For simplicity, let's allow all authenticated users to read, and we'll restrict access at the Next.js layout level.
CREATE POLICY "Authenticated users can read messages"
  ON public.contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users to update (mark as read)
CREATE POLICY "Authenticated users can update messages"
  ON public.contact_messages
  FOR UPDATE
  TO authenticated
  USING (true);
