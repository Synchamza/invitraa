// ─── Block Types ────────────────────────────────────────────
export type BlockType =
  | "hero"
  | "date_venue"
  | "story"
  | "rsvp"
  | "dress_code"
  | "gallery"
  | "countdown";

export interface Block {
  id: string;
  type: BlockType;
  content: Record<string, unknown>;
}

// Per-block default content
export const BLOCK_DEFAULTS: Record<BlockType, Record<string, unknown>> = {
  hero: {
    names: "Sophie & William",
    tagline: "Together with their families",
    subtitle: "request the honour of your presence",
  },
  date_venue: {
    date: "",
    time: "4:00 PM",
    venue_name: "",
    venue_address: "",
    venue_url: "",
  },
  story: {
    heading: "Our Story",
    body: "Write about how you met, your journey together, and what makes your love unique…",
  },
  rsvp: {
    heading: "RSVP",
    message: "Kindly reply by",
    deadline: "",
    collect_meal: false,
    meal_options: "Standard, Vegetarian, Vegan, Halal",
  },
  dress_code: {
    description: "Black tie preferred",
    palette: "Jewel tones, no white",
    note: "",
  },
  gallery: {
    heading: "Our Gallery",
    caption: "",
    images: [],
  },
  countdown: {
    heading: "Counting down to our big day",
  },
};

export const BLOCK_LABELS: Record<BlockType, string> = {
  hero: "Names & Hero",
  date_venue: "Date & Venue",
  story: "Our Story",
  rsvp: "RSVP",
  dress_code: "Dress Code",
  gallery: "Gallery",
  countdown: "Countdown",
};

export const BLOCK_ICONS: Record<BlockType, string> = {
  hero: "✦",
  date_venue: "📅",
  story: "💌",
  rsvp: "✉️",
  dress_code: "👗",
  gallery: "🖼️",
  countdown: "⏳",
};

// ─── Theme Types ─────────────────────────────────────────────
export interface InviteTheme {
  id: string;
  name: string;
  bg: string;
  bgFrom: string;
  bgTo: string;
  text: string;
  accent: string;
  accentLight: string;
  rule: string;
  dark: boolean;
}

export const THEMES: InviteTheme[] = [
  {
    id: "ivory-garden",
    name: "Ivory Garden",
    bg: "linear-gradient(135deg, #FBF7EE 0%, #F5EDE0 100%)",
    bgFrom: "#FBF7EE",
    bgTo: "#F5EDE0",
    text: "#3A1820",
    accent: "#700C34",
    accentLight: "#D89B98",
    rule: "#B5757A",
    dark: false,
  },
  {
    id: "midnight-luxe",
    name: "Midnight Luxe",
    bg: "linear-gradient(135deg, #1C1218 0%, #3A1820 100%)",
    bgFrom: "#1C1218",
    bgTo: "#3A1820",
    text: "#EDBEBA",
    accent: "#EDBEBA",
    accentLight: "#D89B98",
    rule: "#9B5862",
    dark: true,
  },
  {
    id: "rose-gold",
    name: "Rose & Gold",
    bg: "linear-gradient(135deg, #FFF0EB 0%, #FFE5DE 100%)",
    bgFrom: "#FFF0EB",
    bgTo: "#FFE5DE",
    text: "#3A1820",
    accent: "#9B5862",
    accentLight: "#D89B98",
    rule: "#B5757A",
    dark: false,
  },
  {
    id: "deep-wine",
    name: "Deep Wine",
    bg: "linear-gradient(135deg, #700C34 0%, #4A0820 100%)",
    bgFrom: "#700C34",
    bgTo: "#4A0820",
    text: "#EDBEBA",
    accent: "#EDBEBA",
    accentLight: "#D89B98",
    rule: "#9B5862",
    dark: true,
  },
  {
    id: "blush-petal",
    name: "Blush Petal",
    bg: "linear-gradient(135deg, #FDEEF0 0%, #F9DEDE 100%)",
    bgFrom: "#FDEEF0",
    bgTo: "#F9DEDE",
    text: "#3A1820",
    accent: "#B5757A",
    accentLight: "#D89B98",
    rule: "#D89B98",
    dark: false,
  },
  {
    id: "sage-linen",
    name: "Sage & Linen",
    bg: "linear-gradient(135deg, #F0EDE6 0%, #E4DDD1 100%)",
    bgFrom: "#F0EDE6",
    bgTo: "#E4DDD1",
    text: "#3A1820",
    accent: "#4A4036",
    accentLight: "#8A8478",
    rule: "#8A8478",
    dark: false,
  },
];

// ─── Envelope Intro ──────────────────────────────────────────
export interface EnvelopeSettings {
  enabled: boolean;
  envelope_color: string; // hex – main body & flap colour
  seal_color: string;     // hex – wax seal colour
  seal_monogram: string;  // 1-2 chars shown on the seal
}

export const ENVELOPE_DEFAULTS: EnvelopeSettings = {
  enabled: true,
  envelope_color: "#F5EDE0",
  seal_color: "#700C34",
  seal_monogram: "♥",
};

// ─── Invitation State ─────────────────────────────────────────
export interface InvitationState {
  id: string;
  title: string;
  occasion: string;
  theme_id: string;
  status: string;
  event_date: string;
  slug: string;
  blocks: Block[];
  envelope_intro: EnvelopeSettings;
}
