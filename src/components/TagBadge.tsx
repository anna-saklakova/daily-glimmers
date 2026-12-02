import { TagType, TAG_CONFIG } from "@/lib/diary";
import { cn } from "@/lib/utils";

const tagColorMap: Record<TagType, { bg: string; text: string }> = {
  sport: { bg: "bg-tag-sport-bg", text: "text-tag-sport" },
  relationships: { bg: "bg-tag-relationships-bg", text: "text-tag-relationships" },
  hobby: { bg: "bg-tag-hobby-bg", text: "text-tag-hobby" },
  work: { bg: "bg-tag-work-bg", text: "text-tag-work" },
  nutrition: { bg: "bg-tag-nutrition-bg", text: "text-tag-nutrition" },
  housework: { bg: "bg-tag-housework-bg", text: "text-tag-housework" },
};

interface TagBadgeProps {
  tag: TagType;
  className?: string;
}

export function TagBadge({ tag, className }: TagBadgeProps) {
  const config = TAG_CONFIG[tag];
  const colors = tagColorMap[tag];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        colors.bg,
        colors.text,
        className
      )}
    >
      <span>{config.emoji}</span>
      {config.label}
    </span>
  );
}
