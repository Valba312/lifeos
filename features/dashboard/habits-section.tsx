"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Dumbbell,
  BookOpen,
  PenLine,
  Smartphone,
  Flame,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { SectionHeader } from "@/components/shared/section-header";
import { useLifeStore } from "@/store/use-life-store";
import { cn } from "@/lib/utils";
import { motionConfig } from "@/lib/animations";
import { dayLabelsShort, ui } from "@/lib/i18n/ru";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Brain,
  Dumbbell,
  BookOpen,
  PenLine,
  Smartphone,
};

export function HabitsSection() {
  const { habits, toggleHabit } = useLifeStore();

  return (
    <motion.div {...motionConfig}>
      <SectionHeader
        title={ui.dashboard.habits}
        description={ui.dashboard.habitsDesc}
        className="mb-5"
      />
      <div className="space-y-3">
        {habits.map((habit, index) => {
          const Icon = iconMap[habit.icon];
          return (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
            >
              <Card className="transition-all duration-200 hover:border-border/80">
                <CardContent className="p-5">
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => toggleHabit(habit.id)}
                      className={cn(
                        "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-200",
                        habit.completedToday
                          ? "bg-success/20 text-success"
                          : "bg-muted text-muted-foreground hover:bg-accent/20 hover:text-accent"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3
                          className={cn(
                            "text-sm font-medium",
                            habit.completedToday
                              ? "text-foreground"
                              : "text-muted-foreground"
                          )}
                        >
                          {habit.name}
                        </h3>
                        <div className="flex items-center gap-1 text-xs text-warning">
                          <Flame className="h-3.5 w-3.5" />
                          <span className="font-medium">{habit.streak}d</span>
                        </div>
                      </div>
                      <div className="mt-3 flex gap-1.5">
                        {habit.weekProgress.map((done, i) => (
                          <div key={i} className="flex flex-col items-center gap-1">
                            <div
                              className={cn(
                                "h-2 w-2 rounded-full transition-colors duration-200",
                                done ? "bg-success" : "bg-muted"
                              )}
                            />
                            <span className="text-[10px] text-muted-foreground">
                              {dayLabelsShort[i]}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
