import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDiaryEntries } from "@/hooks/use-diary-entries";
import { useInsightsData, InsightRange } from "@/hooks/use-insights-data";
import { TAG_CONFIG } from "@/lib/diary";
import { format } from "date-fns";
import { ArrowLeft, Sun, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { GlimmerHeroCard } from "@/components/GlimmerHeroCard";

const RANGE_OPTIONS: { value: InsightRange; label: string }[] = [
  { value: "7d", label: "7 days" },
  { value: "30d", label: "30 days" },
  { value: "all", label: "All time" },
];

const RANGE_COPY: Record<InsightRange, string> = {
  "7d": "this week",
  "30d": "this month",
  all: "in total",
};

const RANGE_SUBTITLE: Record<InsightRange, string> = {
  "7d": "glimmers this week",
  "30d": "glimmers this month",
  all: "glimmers in total",
};

const Insights = () => {
  const navigate = useNavigate();
  const [range, setRange] = useState<InsightRange>("7d");
  const { entries, loading } = useDiaryEntries();
  const { periodCount, tagStats, pastGlimmer, totalCount } = useInsightsData(entries, range);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl p-4 md:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => navigate("/")}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <Sun className="h-5 w-5 text-primary" />
            <h1 className="text-lg font-semibold tracking-tight">Insights</h1>
          </div>
        </div>

        {/* Range Toggle */}
        <div className="flex items-center gap-1.5 p-1 rounded-lg bg-muted w-fit mb-6">
          {RANGE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setRange(opt.value)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                range === opt.value
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-5">
          {/* Module A: Period Summary — animated hero */}
          <GlimmerHeroCard count={periodCount} subtitle={RANGE_SUBTITLE[range]} />

          {/* Module B: Thematic Constellation */}
          <Card className="border-none shadow-sm insight-fade-in" style={{ animationDelay: "0.08s" }}>
            <CardContent className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-4">
                Where your light came from
              </p>
              <div className="flex flex-col gap-3">
                {tagStats.map((stat) => (
                  <div key={stat.tag} className="flex items-center gap-3">
                    <span className="text-base w-6 text-center shrink-0">{stat.emoji}</span>
                    <span className="text-sm font-medium w-20 shrink-0 text-foreground">
                      {stat.label}
                    </span>
                    <div className="flex-1 h-3 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${Math.max(stat.ratio * 100, stat.count > 0 ? 6 : 0)}%`,
                          backgroundColor: `hsl(var(--tag-${stat.tag}))`,
                          opacity: stat.count > 0 ? 1 : 0.2,
                        }}
                      />
                    </div>
                    <span className="text-xs text-muted-foreground w-8 text-right tabular-nums">
                      {stat.count}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Module C: Glimmer Time Machine */}
          {pastGlimmer && (
            <Card
              className="border-none shadow-sm bg-gradient-to-br from-card to-secondary/60 insight-fade-in"
              style={{ animationDelay: "0.16s" }}
            >
              <CardContent className="p-6">
                <p className="text-sm font-medium text-muted-foreground mb-3">
                  ✨ A random glimmer from the past
                </p>
                <blockquote className="text-base italic text-foreground leading-relaxed border-l-2 border-primary/30 pl-4">
                  "{pastGlimmer.text}"
                </blockquote>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-sm">
                    {TAG_CONFIG[pastGlimmer.tag].emoji}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(pastGlimmer.date + "T00:00:00"), "MMMM d, yyyy")}
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

        </div>
      </div>
    </div>
  );
};

export default Insights;
