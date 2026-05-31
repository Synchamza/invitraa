"use client";

import { useEffect, useRef, useCallback } from "react";
import { useBuilderStore } from "@/lib/builder-store";
import { ENVELOPE_DEFAULTS } from "@/lib/builder-types";
import { createClient } from "@/lib/supabase/client";
import BuilderHeader from "@/components/builder/BuilderHeader";
import LeftPanel from "@/components/builder/LeftPanel";
import PreviewPane from "@/components/builder/PreviewPane";
import PropertiesPanel from "@/components/builder/PropertiesPanel";

interface Props {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  invitation: Record<string, any>;
}

export default function BuilderClient({ invitation }: Props) {
  const { setInvitation, setSaveStatus, saveStatus } = useBuilderStore();
  const storeInvitation = useBuilderStore((s) => s.invitation);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Initialise store
  useEffect(() => {
    setInvitation({
      id: invitation.id,
      title: invitation.title ?? "My Invitation",
      occasion: invitation.occasion ?? "wedding",
      theme_id: invitation.theme_id ?? "ivory-garden",
      status: invitation.status ?? "draft",
      event_date: invitation.event_date ?? "",
      slug: invitation.slug ?? "",
      blocks: invitation.blocks ?? [],
      envelope_intro: invitation.envelope_intro ?? ENVELOPE_DEFAULTS,
    });
  }, [invitation, setInvitation]);

  // Auto-save with 1.5s debounce
  const save = useCallback(async () => {
    if (!storeInvitation) return;
    setSaveStatus("saving");
    const supabase = createClient();
    await supabase
      .from("invitations")
      .update({
        title: storeInvitation.title,
        occasion: storeInvitation.occasion,
        theme_id: storeInvitation.theme_id,
        event_date: storeInvitation.event_date || null,
        blocks: storeInvitation.blocks,
        envelope_intro: storeInvitation.envelope_intro,
        updated_at: new Date().toISOString(),
      })
      .eq("id", storeInvitation.id);
    setSaveStatus("saved");
  }, [storeInvitation, setSaveStatus]);

  useEffect(() => {
    if (saveStatus !== "unsaved") return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(save, 1500);
    return () => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, [saveStatus, save]);

  if (!storeInvitation) {
    return (
      <div className="min-h-screen bg-paper flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-wine border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-paper overflow-hidden">
      <BuilderHeader />
      <div className="flex flex-1 overflow-hidden">
        <LeftPanel />
        <PreviewPane />
        <PropertiesPanel />
      </div>
    </div>
  );
}
