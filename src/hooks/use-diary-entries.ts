import { useState, useEffect, useCallback, useMemo } from "react";
import { DiaryEntry, TagType, formatDateKey, ALL_TAGS } from "@/lib/diary";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export function useDiaryEntries() {
  const { user } = useAuth();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch all entries for the user
  useEffect(() => {
    if (!user) {
      setEntries([]);
      setLoading(false);
      return;
    }

    const fetchEntries = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("glimmers")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setEntries(
          data.map((row) => ({
            id: row.id,
            text: row.content,
            tag: row.tag as TagType,
            date: row.date,
            createdAt: new Date(row.created_at).getTime(),
          }))
        );
      }
      setLoading(false);
    };

    fetchEntries();
  }, [user]);

  // Most-used tag (computed once from initial fetch, stable for the session)
  const mostUsedTag = useMemo<TagType | null>(() => {
    if (entries.length === 0) return null;
    const counts: Record<string, number> = {};
    for (const e of entries) {
      counts[e.tag] = (counts[e.tag] || 0) + 1;
    }
    let best: TagType = entries[0].tag;
    let max = 0;
    for (const t of ALL_TAGS) {
      if ((counts[t] || 0) > max) {
        max = counts[t];
        best = t;
      }
    }
    return best;
  }, [entries]);

  const addEntry = useCallback(
    async (entry: Omit<DiaryEntry, "id" | "createdAt">) => {
      if (!user) return;

      const { data, error } = await supabase
        .from("glimmers")
        .insert({
          user_id: user.id,
          content: entry.text,
          tag: entry.tag,
          date: entry.date,
        })
        .select()
        .single();

      if (!error && data) {
        const newEntry: DiaryEntry = {
          id: data.id,
          text: data.content,
          tag: data.tag as TagType,
          date: data.date,
          createdAt: new Date(data.created_at).getTime(),
        };
        setEntries((prev) => [newEntry, ...prev]);
      }
    },
    [user]
  );

  const deleteEntry = useCallback(
    async (id: string) => {
      if (!user) return;

      const { error } = await supabase.from("glimmers").delete().eq("id", id);
      if (!error) {
        setEntries((prev) => prev.filter((e) => e.id !== id));
      }
    },
    [user]
  );

  const updateEntry = useCallback(
    async (id: string, updates: { text?: string; tag?: TagType; date?: string }) => {
      if (!user) return;

      const dbUpdates: Record<string, string> = {};
      if (updates.text !== undefined) dbUpdates.content = updates.text;
      if (updates.tag !== undefined) dbUpdates.tag = updates.tag;
      if (updates.date !== undefined) dbUpdates.date = updates.date;

      const { error } = await supabase.from("glimmers").update(dbUpdates).eq("id", id);
      if (!error) {
        setEntries((prev) =>
          prev.map((e) =>
            e.id === id ? { ...e, ...updates } : e
          )
        );
      }
    },
    [user]
  );

  const getEntriesForDate = useCallback(
    (date: Date) => {
      const key = formatDateKey(date);
      return entries.filter((e) => e.date === key);
    },
    [entries]
  );

  return { entries, addEntry, deleteEntry, updateEntry, getEntriesForDate, loading, mostUsedTag };
}
