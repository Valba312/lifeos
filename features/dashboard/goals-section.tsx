"use client";

import { motion } from "framer-motion";
import { Calendar, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/shared/section-header";
import { useLifeStore } from "@/store/use-life-store";
import { formatShortDate } from "@/lib/utils";
import { motionConfig } from "@/lib/animations";
import { ui } from "@/lib/i18n/ru";

export function GoalsSection() {
  const goals = useLifeStore((state) => state.goals);
  const priorityVariant = (progress: number) =>
    progress >= 75 ? "success" : progress >= 45 ? "warning" : "danger";

  return (
    <motion.div {...motionConfig}>
      <SectionHeader
        title={ui.dashboard.goals}
        description={ui.dashboard.goalsDesc}
        className="mb-5"
      />
      <div className="space-y-3">
        {goals.length > 0 ? (
          goals.map((goal, index) => {
            const daysLeft = Math.ceil(
              (new Date(goal.targetDate).getTime() - Date.now()) / 86400000
            );
            const recentProgress = Math.max(1, Math.round(goal.progress / 12));

            return (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.2 }}
              >
                <Card className="transition-all duration-200 hover:-translate-y-0.5 hover:border-border/80 hover:bg-card/90">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-medium text-foreground">
                          {goal.title}
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground line-clamp-1">
                          {goal.description}
                        </p>
                      </div>
                      <span className="text-lg font-bold text-foreground">
                        {goal.progress}%
                      </span>
                    </div>
                    <Progress value={goal.progress} className="mt-4 h-1.5" />
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{goal.area}</Badge>
                      <Badge variant={priorityVariant(goal.progress)}>
                        {goal.progress >= 75
                          ? "Высокий шанс"
                          : goal.progress >= 45
                            ? "Средний приоритет"
                            : "Высокий приоритет"}
                      </Badge>
                      <Badge variant="secondary">
                        +{recentProgress}% недавно
                      </Badge>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {daysLeft >= 0
                          ? `Оценка: ${daysLeft} дн.`
                          : "Нужно обновить срок"}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {formatShortDate(goal.targetDate)}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <Target className="mx-auto h-8 w-8 text-accent" />
              <p className="mt-3 text-sm font-medium">Целей пока нет.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Начни с одной цели, которую реально сдвинуть на этой неделе.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </motion.div>
  );
}
