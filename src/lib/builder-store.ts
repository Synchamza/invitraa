"use client";

import { create } from "zustand";
import { Block, BlockType, BLOCK_DEFAULTS, EnvelopeSettings, InvitationState, THEMES } from "./builder-types";

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

interface BuilderStore {
  invitation: InvitationState | null;
  selectedBlockId: string | null;
  saveStatus: "saved" | "saving" | "unsaved";

  // Init
  setInvitation: (inv: InvitationState) => void;

  // Invitation meta
  setTitle: (title: string) => void;
  setTheme: (themeId: string) => void;
  setOccasion: (occasion: string) => void;
  setEventDate: (date: string) => void;

  // Blocks
  addBlock: (type: BlockType) => void;
  removeBlock: (id: string) => void;
  updateBlock: (id: string, content: Record<string, unknown>) => void;
  reorderBlocks: (blocks: Block[]) => void;
  selectBlock: (id: string | null) => void;

  // Envelope intro
  setEnvelopeIntro: (settings: Partial<EnvelopeSettings>) => void;

  // Save
  setSaveStatus: (s: "saved" | "saving" | "unsaved") => void;

  // Derived
  getTheme: () => (typeof THEMES)[0];
}

export const useBuilderStore = create<BuilderStore>((set, get) => ({
  invitation: null,
  selectedBlockId: null,
  saveStatus: "saved",

  setInvitation: (inv) => set({ invitation: inv }),

  setTitle: (title) =>
    set((s) => ({
      invitation: s.invitation ? { ...s.invitation, title } : null,
      saveStatus: "unsaved",
    })),

  setTheme: (theme_id) =>
    set((s) => ({
      invitation: s.invitation ? { ...s.invitation, theme_id } : null,
      saveStatus: "unsaved",
    })),

  setOccasion: (occasion) =>
    set((s) => ({
      invitation: s.invitation ? { ...s.invitation, occasion } : null,
      saveStatus: "unsaved",
    })),

  setEventDate: (event_date) =>
    set((s) => ({
      invitation: s.invitation ? { ...s.invitation, event_date } : null,
      saveStatus: "unsaved",
    })),

  addBlock: (type) =>
    set((s) => {
      if (!s.invitation) return {};
      const newBlock: Block = {
        id: uid(),
        type,
        content: { ...BLOCK_DEFAULTS[type] },
      };
      return {
        invitation: {
          ...s.invitation,
          blocks: [...s.invitation.blocks, newBlock],
        },
        selectedBlockId: newBlock.id,
        saveStatus: "unsaved",
      };
    }),

  removeBlock: (id) =>
    set((s) => {
      if (!s.invitation) return {};
      return {
        invitation: {
          ...s.invitation,
          blocks: s.invitation.blocks.filter((b) => b.id !== id),
        },
        selectedBlockId: s.selectedBlockId === id ? null : s.selectedBlockId,
        saveStatus: "unsaved",
      };
    }),

  updateBlock: (id, content) =>
    set((s) => {
      if (!s.invitation) return {};
      return {
        invitation: {
          ...s.invitation,
          blocks: s.invitation.blocks.map((b) =>
            b.id === id ? { ...b, content: { ...b.content, ...content } } : b
          ),
        },
        saveStatus: "unsaved",
      };
    }),

  reorderBlocks: (blocks) =>
    set((s) => ({
      invitation: s.invitation ? { ...s.invitation, blocks } : null,
      saveStatus: "unsaved",
    })),

  setEnvelopeIntro: (settings) =>
    set((s) => {
      if (!s.invitation) return {};
      return {
        invitation: {
          ...s.invitation,
          envelope_intro: { ...s.invitation.envelope_intro, ...settings },
        },
        saveStatus: "unsaved",
      };
    }),

  selectBlock: (id) => set({ selectedBlockId: id }),

  setSaveStatus: (saveStatus) => set({ saveStatus }),

  getTheme: () => {
    const id = get().invitation?.theme_id ?? "ivory-garden";
    return THEMES.find((t) => t.id === id) ?? THEMES[0];
  },
}));
