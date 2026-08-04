"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Heart,
  Wallet,
  BookOpen,
  Users,
  Moon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionHeader } from "@/components/shared/section-header";
import { TrendIndicator } from "@/components/shared/trend-indicator";
import { lifeAreas } from "@/data/mock-data";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { ui } from "@/lib/i18n/ru";

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Briefcase,
  Heart,
  Wallet,
  BookOpen,
  Users,
  Moon,
};

export function LifeAreas() {
  return (
    <div>
      <SectionHeader
        title={ui.dashboard.lifeAreas}
        description={ui.dashboard.lifeAreasDesc}
        className="mb-5"
      />
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-2 gap-4 lg:grid-cols-3"
      >
        {lifeAreas.map((area) => {
          const Icon = iconMap[area.icon];
          const contribution = Math.max(1, Math.round(area.trendValue * 1.5));
          return (
            <motion.div key={area.id} variants={fadeInUp}>
              <Card className="group cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-border/80 hover:bg-card/90 hover:shadow-glow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${area.color}20` }}
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: area.color }}
                      />
                    </div>
                    <TrendIndicator
                      direction={area.trend}
                      value={area.trendValue}
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-medium text-foreground">
                    {area.name}
                  </h3>
                  <div className="mt-3 flex items-end justify-between">
                    <span className="text-2xl font-bold tracking-tight text-foreground">
                      {area.score}
                    </span>
                    <span className="rounded-lg bg-muted/50 px-2 py-1 text-xs text-muted-foreground">
                      сегодня +{contribution}
                    </span>
                  </div>
                  <Progress
                    value={area.progress}
                    className="mt-3 h-1.5"
                    color={area.color}
                  />
                  <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{area.progress}% {ui.dashboard.progress}</span>
                    <span>{area.trend === "up" ? "растет" : area.trend === "down" ? "просит внимания" : "стабильно"}</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
