"use client";

import { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Plus, Trash2 } from "lucide-react";
import { useBuilderStore } from "@/lib/builder-store";
import {
  BLOCK_LABELS,
  BLOCK_ICONS,
  BlockType,
  THEMES,
  Block,
} from "@/lib/builder-types";

const ADDABLE_BLOCKS: BlockType[] = [
  "hero",
  "date_venue",
  "story",
  "rsvp",
  "dress_code",
  "gallery",
  "countdown",
];

// ── Sortable block item ───────────────────────────────────────
function SortableBlock({ block }: { block: Block }) {
  const { selectedBlockId, selectBlock, removeBlock } = useBuilderStore();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const isSelected = selectedBlockId === block.id;

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={() => selectBlock(isSelected ? null : block.id)}
      className={`group flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
        isSelected
          ? "bg-wine/10 border border-wine/30"
          : "bg-white border border-rose/20 hover:border-rose/40"
      }`}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        onClick={(e) => e.stopPropagation()}
        className="text-smoke/30 hover:text-smoke/60 cursor-grab active:cursor-grabbing flex-shrink-0"
      >
        <GripVertical size={14} />
      </button>

      {/* Icon + label */}
      <span className="text-sm">{BLOCK_ICONS[block.type]}</span>
      <span
        className={`font-body text-sm flex-1 truncate ${
          isSelected ? "text-wine font-medium" : "text-smoke"
        }`}
      >
        {BLOCK_LABELS[block.type]}
      </span>

      {/* Delete */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          removeBlock(block.id);
        }}
        className="opacity-0 group-hover:opacity-100 text-smoke/40 hover:text-red-500 transition-all flex-shrink-0"
      >
        <Trash2 size={13} />
      </button>
    </div>
  );
}

// ── Main LeftPanel ────────────────────────────────────────────
export default function LeftPanel() {
  const [tab, setTab] = useState<"blocks" | "theme">("blocks");
  const { invitation, addBlock, reorderBlocks, setTheme } = useBuilderStore();

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id || !invitation) return;
    const oldIndex = invitation.blocks.findIndex((b) => b.id === active.id);
    const newIndex = invitation.blocks.findIndex((b) => b.id === over.id);
    reorderBlocks(arrayMove(invitation.blocks, oldIndex, newIndex));
  }

  if (!invitation) return null;

  return (
    <aside className="w-72 flex-shrink-0 bg-white border-r border-rose/20 flex flex-col overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-rose/20 flex-shrink-0">
        {(["blocks", "theme"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 font-body text-xs font-medium py-3 capitalize transition-colors ${
              tab === t
                ? "text-wine border-b-2 border-wine"
                : "text-smoke/60 hover:text-smoke"
            }`}
          >
            {t === "blocks" ? "Blocks" : "Theme"}
          </button>
        ))}
      </div>

      {tab === "blocks" && (
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Current blocks (sortable) */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
            {invitation.blocks.length === 0 ? (
              <div className="text-center py-8">
                <p className="font-body text-xs text-smoke/40 leading-relaxed">
                  No blocks yet.
                  <br />
                  Add one below ↓
                </p>
              </div>
            ) : (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={invitation.blocks.map((b) => b.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {invitation.blocks.map((block) => (
                    <SortableBlock key={block.id} block={block} />
                  ))}
                </SortableContext>
              </DndContext>
            )}
          </div>

          {/* Add block palette */}
          <div className="border-t border-rose/20 p-3 flex-shrink-0">
            <p className="font-body text-xs text-smoke/40 uppercase tracking-widest mb-2">
              Add block
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {ADDABLE_BLOCKS.map((type) => (
                <button
                  key={type}
                  onClick={() => addBlock(type)}
                  className="flex items-center gap-1.5 px-2.5 py-2 bg-paper rounded-lg hover:bg-wine/8 hover:text-wine transition-colors text-left group"
                >
                  <span className="text-sm">{BLOCK_ICONS[type]}</span>
                  <span className="font-body text-xs text-smoke group-hover:text-wine truncate">
                    {BLOCK_LABELS[type]}
                  </span>
                  <Plus size={11} className="text-smoke/30 group-hover:text-wine ml-auto flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === "theme" && (
        <div className="flex-1 overflow-y-auto p-3">
          <p className="font-body text-xs text-smoke/40 uppercase tracking-widest mb-3">
            Choose theme
          </p>
          <div className="space-y-2">
            {THEMES.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setTheme(theme.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
                  invitation.theme_id === theme.id
                    ? "border-wine bg-wine/5"
                    : "border-rose/20 hover:border-rose/40 bg-white"
                }`}
              >
                {/* Mini swatch */}
                <div
                  className="w-10 h-10 rounded-lg flex-shrink-0 shadow-sm"
                  style={{ background: theme.bg }}
                />
                <div className="text-left">
                  <div className="font-body text-sm font-medium text-ink">
                    {theme.name}
                  </div>
                  <div className="font-body text-xs text-smoke/50">
                    {theme.dark ? "Dark" : "Light"}
                  </div>
                </div>
                {invitation.theme_id === theme.id && (
                  <div className="ml-auto w-4 h-4 rounded-full bg-wine flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-blush" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
