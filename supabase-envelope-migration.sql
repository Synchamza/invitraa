-- ── Envelope Intro column ─────────────────────────────────────
-- Run this once in Supabase SQL Editor to add envelope animation
-- settings to the invitations table.

ALTER TABLE invitations
ADD COLUMN IF NOT EXISTS envelope_intro JSONB
DEFAULT '{"enabled":true,"envelope_color":"#F5EDE0","seal_color":"#700C34","seal_monogram":"♥"}'::jsonb;

-- Optional: backfill any existing rows that have NULL
UPDATE invitations
SET envelope_intro = '{"enabled":true,"envelope_color":"#F5EDE0","seal_color":"#700C34","seal_monogram":"♥"}'::jsonb
WHERE envelope_intro IS NULL;
