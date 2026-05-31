"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Loader2, Globe, Eye, Copy, Link2 } from "lucide-react";
import { useBuilderStore } from "@/lib/builder-store";
import { createClient } from "@/lib/supabase/client";

export default function BuilderHeader() {
  const { invitation, setTitle, saveStatus, setSaveStatus, setInvitation } = useBuilderStore();
  const storeInvitation = useBuilderStore((s) => s.invitation);
  const [publishing, setPublishing] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!invitation) return null;

  const shareUrl = invitation.slug
    ? `${typeof window !== "undefined" ? window.location.origin : ""}/invite/${invitation.slug}`
    : null;

  async function handlePublish() {
    if (!storeInvitation) return;
    setPublishing(true);

    const supabase = createClient();
    const slug =
      storeInvitation.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
        .slice(0, 48) +
      "-" +
      Math.random().toString(36).slice(2, 6);

    await supabase
      .from("invitations")
      .update({
        status: "published",
        slug,
        blocks: storeInvitation.blocks,
        updated_at: new Date().toISOString(),
      })
      .eq("id", storeInvitation.id);

    // Update store with new slug + status
    setInvitation({ ...storeInvitation, status: "published", slug });
    setSaveStatus("saved");
    setPublishing(false);
  }

  async function handleUpdate() {
    if (!storeInvitation) return;
    setPublishing(true);
    const supabase = createClient();
    await supabase
      .from("invitations")
      .update({
        title: storeInvitation.title,
        theme_id: storeInvitation.theme_id,
        event_date: storeInvitation.event_date || null,
        blocks: storeInvitation.blocks,
        updated_at: new Date().toISOString(),
      })
      .eq("id", storeInvitation.id);
    setSaveStatus("saved");
    setPublishing(false);
  }

  async function copyLink() {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <header className="h-14 bg-white border-b border-rose/20 flex items-center px-4 gap-3 flex-shrink-0 z-30">
      {/* Back */}
      <Link
        href="/dashboard"
        className="flex items-center gap-1.5 text-smoke hover:text-wine transition-colors font-body text-sm flex-shrink-0"
      >
        <ArrowLeft size={15} />
        <span className="hidden sm:inline">Dashboard</span>
      </Link>

      <div className="w-px h-5 bg-rose/20 flex-shrink-0" />

      {/* Title */}
      <input
        value={invitation.title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 font-body text-sm font-medium text-ink bg-transparent outline-none border-b border-transparent focus:border-wine/40 transition-colors px-1 py-0.5 min-w-0"
        placeholder="Invitation title…"
      />

      {/* Save status */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        {saveStatus === "saving" && (
          <>
            <Loader2 size={13} className="text-smoke/40 animate-spin" />
            <span className="font-body text-xs text-smoke/40 hidden sm:inline">Saving…</span>
          </>
        )}
        {saveStatus === "saved" && (
          <>
            <Check size={13} className="text-green-500" />
            <span className="font-body text-xs text-smoke/40 hidden sm:inline">Saved</span>
          </>
        )}
        {saveStatus === "unsaved" && (
          <span className="font-body text-xs text-smoke/40 hidden sm:inline">Unsaved</span>
        )}
      </div>

      <div className="w-px h-5 bg-rose/20 flex-shrink-0" />

      {/* Copy link (only when published) */}
      {invitation.status === "published" && shareUrl && (
        <button
          onClick={copyLink}
          title="Copy shareable link"
          className="flex items-center gap-1.5 font-body text-sm text-smoke hover:text-wine transition-colors flex-shrink-0"
        >
          {copied ? <Check size={14} className="text-green-500" /> : <Link2 size={14} />}
          <span className="hidden md:inline">{copied ? "Copied!" : "Copy link"}</span>
        </button>
      )}

      {/* Preview (only when published) */}
      {invitation.status === "published" && invitation.slug && (
        <Link
          href={`/invite/${invitation.slug}`}
          target="_blank"
          className="flex items-center gap-1.5 font-body text-sm text-smoke hover:text-wine transition-colors flex-shrink-0"
        >
          <Eye size={15} />
          <span className="hidden sm:inline">Preview</span>
        </Link>
      )}

      {/* Publish / Update */}
      <button
        onClick={invitation.status === "published" ? handleUpdate : handlePublish}
        disabled={publishing}
        className="flex items-center gap-1.5 bg-wine text-blush font-body text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-wine-light transition-colors disabled:opacity-60 flex-shrink-0"
      >
        {publishing ? (
          <Loader2 size={13} className="animate-spin" />
        ) : (
          <Globe size={13} />
        )}
        {invitation.status === "published" ? "Update" : "Publish"}
      </button>
    </header>
  );
}
