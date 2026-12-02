import { useEffect, useRef, useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface GlimmerHeroCardProps {
  count: number;
  subtitle: string;
}

// Single star SVG — warm golden
function Star({ size, color = "#FFD666", opacity = 1 }: { size: number; color?: string; opacity?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ opacity }}>
      <path
        d="M12 2L14.09 8.26L20.18 8.26L15.18 12.14L16.82 18.74L12 14.98L7.18 18.74L8.82 12.14L3.82 8.26L9.91 8.26L12 2Z"
        fill={color}
      />
    </svg>
  );
}

// Small clusters of 1-3 tiny stars
interface ClusterConfig {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  delay: number;
  stars: { dx: number; dy: number; size: number; color: string; opacity: number }[];
}

const STAR_COLORS = ["#FFD666", "#FFBE5C", "#FFA94D", "#FFE08A", "#FFC078"];

function generateClusters(): ClusterConfig[] {
  return [
    {
      top: "6%", left: "4%", delay: 0,
      stars: [
        { dx: 0, dy: 0, size: 11, color: STAR_COLORS[0], opacity: 0.9 },
        { dx: 10, dy: 6, size: 7, color: STAR_COLORS[2], opacity: 0.7 },
      ],
    },
    {
      top: "12%", left: "25%", delay: 0.2,
      stars: [
        { dx: 0, dy: 0, size: 6, color: STAR_COLORS[1], opacity: 0.8 },
      ],
    },
    {
      bottom: "10%", left: "8%", delay: 0.12,
      stars: [
        { dx: 0, dy: 0, size: 9, color: STAR_COLORS[3], opacity: 0.85 },
        { dx: 8, dy: -5, size: 5, color: STAR_COLORS[0], opacity: 0.6 },
        { dx: -4, dy: 8, size: 6, color: STAR_COLORS[4], opacity: 0.7 },
      ],
    },
    {
      top: "45%", left: "3%", delay: 0.35,
      stars: [
        { dx: 0, dy: 0, size: 7, color: STAR_COLORS[2], opacity: 0.75 },
        { dx: 9, dy: 3, size: 5, color: STAR_COLORS[1], opacity: 0.6 },
      ],
    },
    {
      bottom: "6%", left: "40%", delay: 0.25,
      stars: [
        { dx: 0, dy: 0, size: 8, color: STAR_COLORS[0], opacity: 0.8 },
      ],
    },
    {
      top: "8%", right: "30%", delay: 0.15,
      stars: [
        { dx: 0, dy: 0, size: 6, color: STAR_COLORS[4], opacity: 0.7 },
        { dx: 7, dy: 5, size: 8, color: STAR_COLORS[3], opacity: 0.85 },
      ],
    },
    {
      bottom: "15%", right: "28%", delay: 0.4,
      stars: [
        { dx: 0, dy: 0, size: 10, color: STAR_COLORS[1], opacity: 0.8 },
        { dx: -6, dy: 7, size: 5, color: STAR_COLORS[0], opacity: 0.6 },
        { dx: 8, dy: 9, size: 6, color: STAR_COLORS[2], opacity: 0.65 },
      ],
    },
    {
      top: "35%", right: "5%", delay: 0.08,
      stars: [
        { dx: 0, dy: 0, size: 7, color: STAR_COLORS[3], opacity: 0.7 },
      ],
    },
  ];
}

export function GlimmerHeroCard({ count, subtitle }: GlimmerHeroCardProps) {
  const [phase, setPhase] = useState<"idle" | "animate" | "done">("idle");
  const hasAnimated = useRef(false);
  const clusters = useMemo(() => generateClusters(), []);

  useEffect(() => {
    if (count === 0 || hasAnimated.current) return;
    hasAnimated.current = true;

    const t1 = setTimeout(() => setPhase("animate"), 100);
    const t2 = setTimeout(() => setPhase("done"), 3200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [count]);

  const noAnimation = count === 0;
  const showSparkles = phase === "animate";

  return (
    <div style={{ perspective: "800px" }}>
      <Card
        className={`border-none shadow-sm bg-gradient-to-br from-card to-accent/40 relative overflow-hidden ${
          noAnimation
            ? "insight-fade-in"
            : phase === "animate" || phase === "done"
            ? "hero-card-flip"
            : "hero-card-hidden"
        }`}
      >
        {showSparkles && (
          <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
            {/* Big hero emoji — centered vertically, right next to text */}
            <div
              className="absolute"
              style={{ top: "50%", left: "180px", transform: "translateY(-50%)" }}
            >
              <span
                className="hero-sparkle-big block"
                style={{ animationDelay: "0s", fontSize: 36, lineHeight: 1 }}
              >
                ✨
              </span>
            </div>

            {/* Star clusters */}
            {clusters.map((cluster, ci) => {
              const { stars, delay, ...pos } = cluster;
              return (
                <span
                  key={ci}
                  className="absolute hero-sparkle-cluster"
                  style={{ ...pos, animationDelay: `${delay}s` }}
                >
                  {stars.map((star, si) => (
                    <span
                      key={si}
                      className="absolute"
                      style={{
                        left: star.dx,
                        top: star.dy,
                      }}
                    >
                      <Star size={star.size} color={star.color} opacity={star.opacity} />
                    </span>
                  ))}
                </span>
              );
            })}
          </div>
        )}

        <CardContent className="p-6 relative z-20">
          <p className="text-sm font-medium text-muted-foreground mb-1">You've saved</p>
          <p className="text-3xl font-bold tracking-tight text-foreground">
            {count}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            {subtitle}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
