import { useState, useEffect } from "react";
import { format, isToday } from "date-fns";
import { TagType, TAG_CONFIG, ALL_TAGS, formatDateKey } from "@/lib/diary";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";

const tagColorMap: Record<TagType, { selected: string; ring: string }> = {
  sport: { selected: "bg-tag-sport-bg text-tag-sport border-tag-sport", ring: "ring-tag-sport" },
  relationships: { selected: "bg-tag-relationships-bg text-tag-relationships border-tag-relationships", ring: "ring-tag-relationships" },
  hobby: { selected: "bg-tag-hobby-bg text-tag-hobby border-tag-hobby", ring: "ring-tag-hobby" },
  work: { selected: "bg-tag-work-bg text-tag-work border-tag-work", ring: "ring-tag-work" },
  nutrition: { selected: "bg-tag-nutrition-bg text-tag-nutrition border-tag-nutrition", ring: "ring-tag-nutrition" },
  housework: { selected: "bg-tag-housework-bg text-tag-housework border-tag-housework", ring: "ring-tag-housework" },
};

interface EntryFormProps {
  selectedDate: Date;
  onAdd: (entry: { text: string; tag: TagType; date: string }) => void;
  isRange?: boolean;
  rangeDays?: number;
  defaultTag?: TagType | null;
}

export function EntryForm({ selectedDate, onAdd, isRange = false, rangeDays = 0, defaultTag = null }: EntryFormProps) {
  const [text, setText] = useState("");
  const [tag, setTag] = useState<TagType | null>(defaultTag);

  // Sync defaultTag when it loads async
  useEffect(() => {
    if (defaultTag && tag === null) setTag(defaultTag);
  }, [defaultTag]);

  const canAdd = !isRange;

  const handleSubmit = () => {
    if (!canAdd || !text.trim() || !tag) return;
    onAdd({ text: text.trim(), tag, date: formatDateKey(selectedDate) });
    setText("");
    setTag(defaultTag);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  if (isRange) {
    return (
      <div className="rounded-xl border bg-card p-4 shadow-sm">
        <p className="text-sm text-muted-foreground text-center py-3">
          Please select a single day instead of a range to add a new glimmer.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card p-4 shadow-sm">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value.slice(0, 2000))}
        onKeyDown={handleKeyDown}
        placeholder={isToday(selectedDate) ? "What good thing happened today? ✨" : "What good thing happened that day? ✨"}
        className="w-full resize-none bg-transparent text-sm placeholder:text-muted-foreground focus:outline-none min-h-[60px]"
        rows={2}
        maxLength={2000}
      />
      {text.length >= 1500 && (
        <p className="text-[11px] text-muted-foreground text-right">
          {2000 - text.length} characters left
        </p>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {ALL_TAGS.map((t) => {
          const config = TAG_CONFIG[t];
          const colors = tagColorMap[t];
          const isSelected = tag === t;
          return (
            <button
              key={t}
              onClick={() => setTag(isSelected ? null : t)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-all",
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

      <div className="mt-3 flex items-center">
        <span className="text-[11px] text-muted-foreground/50">
          {isToday(selectedDate) ? "Today" : format(selectedDate, "MMM d")}
        </span>

        <Button
          size="sm"
          onClick={handleSubmit}
          disabled={!text.trim() || !tag}
          className="ml-auto rounded-full gap-1"
        >
          <Plus className="h-4 w-4" />
          Add
        </Button>
      </div>
    </div>
  );
}
