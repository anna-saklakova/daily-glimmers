import { useState } from "react";
import { format, parse } from "date-fns";
import { DiaryEntry, TagType, TAG_CONFIG, ALL_TAGS } from "@/lib/diary";
import { TagBadge } from "@/components/TagBadge";
import { Trash2, Pencil, Check, X } from "lucide-react";
import { cn } from "@/lib/utils";

const tagColorMap: Record<TagType, { selected: string }> = {
  sport: { selected: "bg-tag-sport-bg text-tag-sport border-tag-sport" },
  relationships: { selected: "bg-tag-relationships-bg text-tag-relationships border-tag-relationships" },
  hobby: { selected: "bg-tag-hobby-bg text-tag-hobby border-tag-hobby" },
  work: { selected: "bg-tag-work-bg text-tag-work border-tag-work" },
  nutrition: { selected: "bg-tag-nutrition-bg text-tag-nutrition border-tag-nutrition" },
  housework: { selected: "bg-tag-housework-bg text-tag-housework border-tag-housework" },
};

interface EntryCardProps {
  entry: DiaryEntry;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: { text?: string; tag?: TagType; date?: string }) => void;
  index: number;
}

export function EntryCard({ entry, onDelete, onUpdate, index }: EntryCardProps) {
  const [editing, setEditing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [editText, setEditText] = useState(entry.text);
  const [editTag, setEditTag] = useState<TagType>(entry.tag);
  const [editDate, setEditDate] = useState(entry.date);
  const isLong = entry.text.length > 200 || entry.text.split('\n').length > 3;

  const dateLabel = format(parse(entry.date, "yyyy-MM-dd", new Date()), "MMM d");

  const startEdit = () => {
    setEditText(entry.text);
    setEditTag(entry.tag);
    setEditDate(entry.date);
    setEditing(true);
  };

  const cancelEdit = () => setEditing(false);

  const saveEdit = () => {
    if (!editText.trim()) return;
    const updates: { text?: string; tag?: TagType; date?: string } = {};
    if (editText.trim() !== entry.text) updates.text = editText.trim();
    if (editTag !== entry.tag) updates.tag = editTag;
    if (editDate !== entry.date) updates.date = editDate;
    if (Object.keys(updates).length > 0) {
      onUpdate(entry.id, updates);
    }
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      saveEdit();
    }
    if (e.key === "Escape") cancelEdit();
  };

  if (editing) {
    return (
      <div
        className="card-enter rounded-xl border border-primary/30 bg-card p-4 shadow-sm"
        style={{ animationDelay: `${index * 60}ms` }}
      >
        <textarea
          value={editText}
          onChange={(e) => setEditText(e.target.value.slice(0, 2000))}
          onKeyDown={handleKeyDown}
          className="w-full resize-none bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none min-h-[50px]"
          rows={2}
          autoFocus
          maxLength={2000}
        />
        {editText.length >= 1500 && (
          <p className="text-[11px] text-muted-foreground text-right">
            {2000 - editText.length} characters left
          </p>
        )}
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {ALL_TAGS.map((t) => {
            const config = TAG_CONFIG[t];
            const colors = tagColorMap[t];
            const isSelected = editTag === t;
            return (
              <button
                key={t}
                onClick={() => setEditTag(t)}
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-all",
                  isSelected
                    ? colors.selected
                    : "border-border text-muted-foreground hover:border-foreground/20"
                )}
              >
                {config.emoji} {config.label}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <input
            type="date"
            value={editDate}
            onChange={(e) => setEditDate(e.target.value)}
            max={format(new Date(), "yyyy-MM-dd")}
            className="rounded-md border border-input bg-background px-2 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-ring"
          />
          <div className="ml-auto flex gap-1">
            <button
              onClick={cancelEdit}
              className="rounded-md px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Cancel"
            >
              Cancel
            </button>
            <button
              onClick={saveEdit}
              disabled={!editText.trim()}
              className="rounded-md px-2.5 py-1 text-xs font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors disabled:opacity-40"
              aria-label="Save"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="card-enter group flex items-start gap-3 rounded-xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex-1 min-w-0">
        <p className={cn(
          "text-sm leading-relaxed whitespace-pre-wrap break-words",
          isLong && !expanded && "line-clamp-3"
        )}>
          {entry.text}
        </p>
        {isLong && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-primary hover:underline mt-1"
          >
            {expanded ? "Show less" : "Show more"}
          </button>
        )}
        <div className="mt-2 flex items-center gap-2">
          <TagBadge tag={entry.tag} />
          <span className="text-[11px] text-muted-foreground/50">{dateLabel}</span>
        </div>
      </div>
      <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={startEdit}
          className="text-muted-foreground hover:text-foreground p-1 rounded"
          aria-label="Edit entry"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={() => onDelete(entry.id)}
          className="text-muted-foreground hover:text-destructive p-1 rounded"
          aria-label="Delete entry"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
