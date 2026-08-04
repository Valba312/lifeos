"use client";

import { motion } from "framer-motion";
import { Check, Circle, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SectionHeader } from "@/components/shared/section-header";
import { useLifeStore } from "@/store/use-life-store";
import { cn } from "@/lib/utils";
import { motionConfig } from "@/lib/animations";
import { ui } from "@/lib/i18n/ru";

const priorityVariant = {
  high: "danger" as const,
  medium: "warning" as const,
  low: "secondary" as const,
};

export function TodaysFocus() {
  const { focusTasks, toggleFocusTask } = useLifeStore();
  const missionTasks = focusTasks.slice(0, 3);
  const reward = {
    high: 8,
    medium: 5,
    low: 3,
  };
  const totalReward = missionTasks
    .filter((task) => !task.completed)
    .reduce((sum, task) => sum + reward[task.priority], 0);

  return (
    <motion.div {...motionConfig}>
      <SectionHeader
        title="Миссия дня"
        description={`Заверши ключевые действия и получи до +${totalReward} XP к Life Score.`}
        className="mb-5"
      />
      <Card>
        <CardContent className="p-0">
          {missionTasks.length > 0 ? (
            <ul className="divide-y divide-border">
              {missionTasks.map((task, index) => (
                <motion.li
                  key={task.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.2 }}
                >
                  <button
                    onClick={() => toggleFocusTask(task.id)}
                    className="flex w-full items-start gap-4 p-5 text-left transition-colors duration-200 hover:bg-muted/30"
                  >
                    <div
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200",
                        task.completed
                          ? "border-success bg-success"
                          : "border-muted-foreground/40 hover:border-accent"
                      )}
                    >
                      {task.completed ? (
                        <Check className="h-3 w-3 text-white" />
                      ) : (
                        <Circle className="h-3 w-3 text-transparent" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <p
                          className={cn(
                            "text-sm font-medium transition-all duration-200",
                            task.completed
                              ? "text-muted-foreground line-through"
                              : "text-foreground"
                          )}
                        >
                          {task.title}
                        </p>
                        <span className="shrink-0 rounded-lg bg-success/15 px-2 py-1 text-xs font-medium text-success">
                          +{reward[task.priority]} XP
                        </span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <Badge variant="outline">{task.area}</Badge>
                        <Badge variant={priorityVariant[task.priority]}>
                          {ui.priority[task.priority]}
                        </Badge>
                      </div>
                    </div>
                  </button>
                </motion.li>
              ))}
            </ul>
          ) : (
            <div className="p-6 text-center">
              <Trophy className="mx-auto h-8 w-8 text-accent" />
              <p className="mt-3 text-sm font-medium">Сегодня миссий нет.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Добавь одну маленькую задачу, чтобы день получил направление.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
