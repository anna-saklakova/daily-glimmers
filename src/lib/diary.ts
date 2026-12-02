import { format } from "date-fns";

export type TagType = "sport" | "relationships" | "hobby" | "work" | "nutrition" | "housework";

export interface DiaryEntry {
  id: string;
  text: string;
  tag: TagType;
  date: string; // YYYY-MM-DD
  createdAt: number;
}

export const TAG_CONFIG: Record<TagType, { label: string; emoji: string }> = {
  sport: { label: "Sport", emoji: "🏃" },
  relationships: { label: "Connection", emoji: "❤️" },
  hobby: { label: "Leisure", emoji: "🎨" },
  work: { label: "Work", emoji: "💼" },
  nutrition: { label: "Nutrition", emoji: "🥗" },
  housework: { label: "Living", emoji: "🏠" },
};

export const ALL_TAGS: TagType[] = ["sport", "relationships", "hobby", "work", "nutrition", "housework"];

export function formatDateKey(date: Date): string {
  return format(date, "yyyy-MM-dd");
}
