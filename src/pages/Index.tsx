import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { format, isToday, isWithinInterval, startOfDay, endOfDay, subDays } from "date-fns";
import { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { EntryForm } from "@/components/EntryForm";
import { EntryCard } from "@/components/EntryCard";
import { TagFilter } from "@/components/TagFilter";
import { useDiaryEntries } from "@/hooks/use-diary-entries";
import { useAuth } from "@/hooks/useAuth";
import { TagType, ALL_TAGS } from "@/lib/diary";
import { Sparkles, CalendarDays, CalendarRange, LogOut, Loader2, Settings, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type SelectionMode = "day" | "range";

const Index = () => {
  const [mode, setMode] = useState<SelectionMode>("day");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>({
    from: new Date(),
    to: undefined,
  });
  const [filterTags, setFilterTags] = useState<TagType[]>([]);
  const { entries, addEntry, deleteEntry, updateEntry, loading, mostUsedTag } = useDiaryEntries();
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const daysWithEntries = useMemo(() => {
    const dates = new Set(entries.map((e) => e.date));
    return [...dates].map((d) => new Date(d + "T00:00:00"));
  }, [entries]);

  const switchMode = (newMode: SelectionMode) => {
    if (newMode === mode) return;
    if (newMode === "day") {
      // Reset to first date of previous range or today
      setSelectedDate(selectedRange?.from ?? new Date());
    } else {
      // Seed range from current day selection
      setSelectedRange({ from: selectedDate ?? new Date(), to: undefined });
    }
    setMode(newMode);
  };

  // Compute effective date boundaries
  const effectiveFrom = mode === "day" ? selectedDate : selectedRange?.from;
  const effectiveTo = mode === "day" ? selectedDate : selectedRange?.to;

  const rangeEntries = useMemo(() => {
    if (!effectiveFrom) return [];
    const start = startOfDay(effectiveFrom);
    const end = effectiveTo ? endOfDay(effectiveTo) : endOfDay(effectiveFrom);
    return entries.filter((e) => {
      const d = new Date(e.date + "T00:00:00");
      return isWithinInterval(d, { start, end });
    });
  }, [entries, effectiveFrom, effectiveTo]);

  const filteredEntries = useMemo(() => {
    let result =
      filterTags.length > 0
        ? rangeEntries.filter((e) => filterTags.includes(e.tag))
        : rangeEntries;

    return [...result].sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      const tagDiff = ALL_TAGS.indexOf(a.tag) - ALL_TAGS.indexOf(b.tag);
      if (tagDiff !== 0) return tagDiff;
      return a.createdAt - b.createdAt;
    });
  }, [rangeEntries, filterTags]);

  const dateLabel = useMemo(() => {
    if (!effectiveFrom) return "Select a date";
    if (mode === "day") {
      return isToday(effectiveFrom) ? "Today" : format(effectiveFrom, "MMMM d, yyyy");
    }
    if (!effectiveTo || effectiveFrom.getTime() === effectiveTo.getTime()) {
      return isToday(effectiveFrom) ? "Today" : format(effectiveFrom, "MMMM d, yyyy");
    }
    return `${format(effectiveFrom, "MMM d")} — ${format(effectiveTo, "MMM d, yyyy")}`;
  }, [effectiveFrom, effectiveTo, mode]);

  const entryDate = effectiveFrom ?? new Date();
  const isSingleDay = mode === "day" || (effectiveFrom && (!effectiveTo || effectiveFrom.getTime() === effectiveTo.getTime()));
  const isRange = mode === "range" && !!(effectiveFrom && effectiveTo && effectiveFrom.getTime() !== effectiveTo.getTime());
  const rangeDays = isRange
    ? Math.round((effectiveTo!.getTime() - effectiveFrom!.getTime()) / (1000 * 60 * 60 * 24)) + 1
    : 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-5xl flex-col md:flex-row gap-6 p-4 md:p-8">
        {/* Sidebar */}
        <aside className="md:w-[280px] shrink-0">
          <div className="sticky top-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <h1 className="text-lg font-semibold tracking-tight">Daily Glimmers</h1>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => navigate("/insights")}
                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                title="Insights"
              >
                <Sun className="h-4 w-4" />
              </button>
              <button
                onClick={() => navigate("/settings")}
                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                title="Settings"
              >
                <Settings className="h-4 w-4" />
              </button>
              <button
                onClick={signOut}
                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors"
                title="Log out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
            <div className="rounded-xl border bg-card p-2 shadow-sm">
              {mode === "day" ? (
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date > new Date()}
                  modifiers={{ hasEntry: daysWithEntries }}
                  modifiersClassNames={{ hasEntry: "day-has-entry" }}
                  className={cn("p-3 pointer-events-auto")}
                />
              ) : (
                <Calendar
                  mode="range"
                  selected={selectedRange}
                  onSelect={setSelectedRange}
                  disabled={(date) => date > new Date()}
                  modifiers={{ hasEntry: daysWithEntries }}
                  modifiersClassNames={{ hasEntry: "day-has-entry" }}
                  className={cn("p-3 pointer-events-auto")}
                />
              )}

              {/* Mode Switcher */}
              <div className="flex gap-1 p-1 rounded-lg bg-muted mt-1">
                <button
                  onClick={() => switchMode("day")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                    mode === "day"
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <CalendarDays className="h-3.5 w-3.5" />
                  Day
                </button>
                <button
                  onClick={() => switchMode("range")}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                    mode === "range"
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <CalendarRange className="h-3.5 w-3.5" />
                  Range
                </button>
              </div>

              {/* Quick jumps */}
              <div className="flex gap-1 mt-1">
                <button
                  onClick={() => {
                    setMode("day");
                    setSelectedDate(new Date());
                  }}
                  className="flex-1 rounded-md bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Today
                </button>
                <button
                  onClick={() => {
                    const today = new Date();
                    setMode("range");
                    setSelectedRange({ from: subDays(today, 6), to: today });
                  }}
                  className="flex-1 rounded-md bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Last week
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 md:pt-[52px]">
          <EntryForm selectedDate={entryDate} onAdd={addEntry} isRange={!isSingleDay} rangeDays={rangeDays} defaultTag={mostUsedTag} />

          <div className="mt-6 mb-4">
            <h2 className="text-2xl font-semibold tracking-tight">{dateLabel}</h2>
            <p className="text-sm text-muted-foreground mt-1">
              {rangeEntries.length === 0
                ? "No glimmers yet — add your first one!"
                : `${rangeEntries.length} glimmer${rangeEntries.length === 1 ? "" : "s"} recorded`}
            </p>
          </div>

          {rangeEntries.length > 0 && (
            <div className="mb-4 fade-in">
              <TagFilter activeTags={filterTags} onSelect={setFilterTags} />
            </div>
          )}

          <div className="mt-2 flex flex-col gap-3">
            {loading && (
              <div className="flex justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin text-primary" />
              </div>
            )}
            {!loading && filteredEntries.length === 0 && rangeEntries.length > 0 && (
              <p className="text-sm text-muted-foreground text-center py-8">
                No entries with this filter.
              </p>
            )}
            {!loading && filteredEntries.map((entry, i) => (
              <EntryCard key={entry.id} entry={entry} onDelete={deleteEntry} onUpdate={updateEntry} index={i} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
