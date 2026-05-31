-- ============================================================
-- INVITRAA — Database Schema
-- Run this in Supabase SQL Editor
-- ============================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- PROFILES (extends auth.users)
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id            UUID        PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email         TEXT,
  full_name     TEXT,
  avatar_url    TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ============================================================
-- INVITATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS invitations (
  id                    UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id               UUID        NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title                 TEXT        NOT NULL DEFAULT 'My Invitation',
  occasion              TEXT        DEFAULT 'wedding',   -- wedding | birthday | anniversary | baby_shower | corporate | other
  theme_id              TEXT,
  status                TEXT        DEFAULT 'draft',     -- draft | published | archived
  slug                  TEXT        UNIQUE,
  is_password_protected BOOLEAN     DEFAULT FALSE,
  password_hash         TEXT,
  event_date            TIMESTAMPTZ,
  venue_name            TEXT,
  venue_address         TEXT,
  venue_lat             DECIMAL(10, 7),
  venue_lng             DECIMAL(10, 7),
  music_url             TEXT,
  cover_image_url       TEXT,
  blocks                JSONB       DEFAULT '[]',        -- drag-drop builder blocks
  settings              JSONB       DEFAULT '{}',        -- theme overrides, colors, fonts
  rsvp_deadline         TIMESTAMPTZ,
  max_guests            INTEGER,
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER invitations_updated_at
  BEFORE UPDATE ON invitations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ============================================================
-- GUESTS
-- ============================================================
CREATE TABLE IF NOT EXISTS guests (
  id                    UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id         UUID        NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
  name                  TEXT        NOT NULL,
  email                 TEXT,
  phone                 TEXT,
  group_name            TEXT,                            -- bride_side | groom_side | vip | family | friends
  plus_ones_allowed     INTEGER     DEFAULT 0,
  personal_link_token   TEXT        UNIQUE DEFAULT encode(gen_random_bytes(12), 'hex'),
  notes                 TEXT,
  created_at            TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- RSVPs
-- ============================================================
CREATE TABLE IF NOT EXISTS rsvps (
  id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id     UUID        NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
  guest_id          UUID        REFERENCES guests(id) ON DELETE SET NULL,
  guest_token       TEXT,                                -- for link-based RSVP
  name              TEXT        NOT NULL,
  email             TEXT,
  phone             TEXT,
  status            TEXT        NOT NULL,               -- attending | declined | maybe
  plus_ones         INTEGER     DEFAULT 0,
  meal_preference   TEXT,                               -- standard | vegetarian | vegan | halal | kosher
  dietary_notes     TEXT,
  message           TEXT,
  opened_at         TIMESTAMPTZ,
  responded_at      TIMESTAMPTZ DEFAULT NOW(),
  created_at        TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- INVITE ANALYTICS (page views)
-- ============================================================
CREATE TABLE IF NOT EXISTS invite_views (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  invitation_id   UUID        NOT NULL REFERENCES invitations(id) ON DELETE CASCADE,
  viewer_token    TEXT,
  referrer        TEXT,                                 -- whatsapp | email | direct | instagram
  viewed_at       TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE profiles     ENABLE ROW LEVEL SECURITY;
ALTER TABLE invitations  ENABLE ROW LEVEL SECURITY;
ALTER TABLE guests       ENABLE ROW LEVEL SECURITY;
ALTER TABLE rsvps        ENABLE ROW LEVEL SECURITY;
ALTER TABLE invite_views ENABLE ROW LEVEL SECURITY;

-- Profiles: only own profile
CREATE POLICY "profiles: own row" ON profiles
  FOR ALL USING (auth.uid() = id);

-- Invitations: only own invitations
CREATE POLICY "invitations: own rows" ON invitations
  FOR ALL USING (auth.uid() = user_id);

-- Public can read published invitations (for /invite/:slug page)
CREATE POLICY "invitations: public read published" ON invitations
  FOR SELECT USING (status = 'published');

-- Guests: owner can manage
CREATE POLICY "guests: owner can manage" ON guests
  FOR ALL USING (
    invitation_id IN (
      SELECT id FROM invitations WHERE user_id = auth.uid()
    )
  );

-- RSVPs: anyone can insert (guests submitting RSVP), owner can read all
CREATE POLICY "rsvps: public insert" ON rsvps
  FOR INSERT WITH CHECK (true);

CREATE POLICY "rsvps: owner can read" ON rsvps
  FOR SELECT USING (
    invitation_id IN (
      SELECT id FROM invitations WHERE user_id = auth.uid()
    )
  );

-- Invite views: anyone can insert, owner can read
CREATE POLICY "invite_views: public insert" ON invite_views
  FOR INSERT WITH CHECK (true);

CREATE POLICY "invite_views: owner can read" ON invite_views
  FOR SELECT USING (
    invitation_id IN (
      SELECT id FROM invitations WHERE user_id = auth.uid()
    )
  );

-- ============================================================
-- INDEXES (performance)
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_invitations_user_id   ON invitations(user_id);
CREATE INDEX IF NOT EXISTS idx_invitations_slug      ON invitations(slug);
CREATE INDEX IF NOT EXISTS idx_invitations_status    ON invitations(status);
CREATE INDEX IF NOT EXISTS idx_guests_invitation_id  ON guests(invitation_id);
CREATE INDEX IF NOT EXISTS idx_guests_token          ON guests(personal_link_token);
CREATE INDEX IF NOT EXISTS idx_rsvps_invitation_id   ON rsvps(invitation_id);
CREATE INDEX IF NOT EXISTS idx_invite_views_inv_id   ON invite_views(invitation_id);
