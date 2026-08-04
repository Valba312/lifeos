"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useLifeStore } from "@/store/use-life-store";
import { userProfile } from "@/data/mock-data";
import { motionConfig } from "@/lib/animations";

const levelSize = 100;

const taskReward = {
  high: 8,
  medium: 5,
  low: 3,
};

export function XpPanel() {
  const focusTasks = useLifeStore((state) => state.focusTasks);
  const level = Math.floor(userProfile.lifeScore / 10);
  const currentXp = userProfile.lifeScore % levelSize;
  const xpToNext = levelSize - currentXp;
  const recentRewards = focusTasks
    .filter((task) => task.completed)
    .slice(0, 3)
    .map((task) => ({
      title: task.title,
      xp: taskReward[task.priority],
    }));

  return (
    <motion.div {...motionConfig}>
      <Card className="h-full overflow-hidden transition-all duration-200 hover:border-border/80">
        <CardContent className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium uppercase text-muted-foreground">
                Уровень {level}
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                {currentXp} XP
              </h2>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>

          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
              <span>До уровня {level + 1}</span>
              <span>{xpToNext} XP</span>
            </div>
            <Progress value={currentXp} className="h-2" />
          </div>

          <div className="mt-5 space-y-2">
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Последние награды
            </p>
            {recentRewards.length > 0 ? (
              recentRewards.map((reward) => (
                <div
                  key={reward.title}
                  className="flex items-center justify-between rounded-xl bg-muted/40 px-3 py-2 text-sm"
                >
                  <span className="truncate text-muted-foreground">
                    {reward.title}
                  </span>
                  <span className="font-medium text-success">
                    +{reward.xp} XP
                  </span>
                </div>
              ))
            ) : (
              <p className="rounded-xl bg-muted/40 px-3 py-3 text-sm text-muted-foreground">
                Заверши первую миссию дня, чтобы получить XP.
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
