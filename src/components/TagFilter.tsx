import { TagType, TAG_CONFIG, ALL_TAGS } from "@/lib/diary";
import { cn } from "@/lib/utils";

const tagFilterMap: Record<TagType, string> = {
  sport: "bg-tag-sport-bg text-tag-sport",
  relationships: "bg-tag-relationships-bg text-tag-relationships",
  hobby: "bg-tag-hobby-bg text-tag-hobby",
  work: "bg-tag-work-bg text-tag-work",
  nutrition: "bg-tag-nutrition-bg text-tag-nutrition",
  housework: "bg-tag-housework-bg text-tag-housework",
};

interface TagFilterProps {
  activeTags: TagType[];
  onSelect: (tags: TagType[]) => void;
}

export function TagFilter({ activeTags, onSelect }: TagFilterProps) {
  const toggleTag = (tag: TagType) => {
    if (activeTags.includes(tag)) {
      onSelect(activeTags.filter((t) => t !== tag));
    } else {
      onSelect([...activeTags, tag]);
    }
  };

  return (
    <div className="flex flex-wrap gap-1.5">
      <button
        onClick={() => onSelect([])}
        className={cn(
          "rounded-full px-3 py-1 text-xs font-medium transition-all",
          activeTags.length === 0
            ? "bg-foreground text-background"
            : "bg-secondary text-muted-foreground hover:text-foreground"
        )}
      >
        All
      </button>
      {ALL_TAGS.map((t) => {
        const isActive = activeTags.includes(t);
        return (
          <button
            key={t}
            onClick={() => toggleTag(t)}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-all",
              isActive
                ? tagFilterMap[t]
                : "bg-secondary text-muted-foreground hover:text-foreground"
            )}
          >
            {TAG_CONFIG[t].emoji} {TAG_CONFIG[t].label}
          </button>
        );
      })}
    </div>
  );
}
