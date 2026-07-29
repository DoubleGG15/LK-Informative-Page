/*
# Create contact_messages table (single-tenant, no auth)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — sender's full name
  - `email` (text, not null) — sender's email address
  - `message` (text, not null) — the contact message body
  - `created_at` (timestamptz, defaults to now()) — submission timestamp
  - `is_read` (boolean, default false) — flag for admin tracking

2. Security
- Enable RLS on `contact_messages`.
- INSERT policy for `anon, authenticated` with `WITH CHECK (true)` — the public
  contact form needs to submit messages without signing in.
- No SELECT / UPDATE / DELETE policies — RLS blocks all reads from the
  frontend (anon key). Only the service-role key (server-side) can read/manage
  messages. This protects submitted messages from public access.
*/ 

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now(),
  is_read boolean NOT NULL DEFAULT false
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_contact_messages" ON contact_messages;
CREATE POLICY "anon_insert_contact_messages"
ON contact_messages FOR INSERT
TO anon, authenticated WITH CHECK (true);
