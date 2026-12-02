import { useMemo } from "react";
import { subDays, startOfDay } from "date-fns";
import { DiaryEntry, TagType, TAG_CONFIG, ALL_TAGS } from "@/lib/diary";

export type InsightRange = "7d" | "30d" | "all";

export interface TagStat {
  tag: TagType;
  label: string;
  emoji: string;
  count: number;
  ratio: number; // 0-1
}

export function useInsightsData(entries: DiaryEntry[], range: InsightRange = "7d") {
  const today = startOfDay(new Date());
  const twoWeeksAgo = subDays(today, 14);

  // Filter entries by selected range
  const filtered = useMemo(() => {
    if (range === "all") return entries;
    const days = range === "7d" ? 6 : 29;
    const cutoff = subDays(today, days).toISOString().slice(0, 10);
    return entries.filter((e) => e.date >= cutoff);
  }, [entries, range, today]);

  // Module A: Period count
  const periodCount = filtered.length;

  // Module B: Thematic Constellation
  const tagStats = useMemo<TagStat[]>(() => {
    const counts: Record<string, number> = {};
    for (const e of filtered) {
      counts[e.tag] = (counts[e.tag] || 0) + 1;
    }
    const max = Math.max(1, ...Object.values(counts));
    return ALL_TAGS
      .map((tag) => ({
        tag,
        label: TAG_CONFIG[tag].label,
        emoji: TAG_CONFIG[tag].emoji,
        count: counts[tag] || 0,
        ratio: (counts[tag] || 0) / max,
      }))
      .sort((a, b) => b.count - a.count);
  }, [filtered]);

  // Module C: Random glimmer from selected period
  const pastGlimmer = useMemo<DiaryEntry | null>(() => {
    if (filtered.length === 0) return null;
    return filtered[Math.floor(Math.random() * filtered.length)];
  }, [filtered]);

  // Module D: total count
  const totalCount = entries.length;

  return { periodCount, tagStats, pastGlimmer, totalCount };
}
