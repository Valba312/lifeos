"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CircularProgress } from "@/components/shared/circular-progress";
import { Progress } from "@/components/ui/progress";
import { TrendIndicator } from "@/components/shared/trend-indicator";
import { userProfile } from "@/data/mock-data";
import { motionConfig } from "@/lib/animations";
import { ui } from "@/lib/i18n/ru";

export function LifeScore() {
  const diff = userProfile.lifeScore - userProfile.previousLifeScore;
  const nextLevel = Math.ceil(userProfile.lifeScore / 10) * 10;
  const progressToNext = (userProfile.lifeScore % 10) * 10;
  const xpRemaining = nextLevel - userProfile.lifeScore;

  return (
    <motion.div {...motionConfig}>
      <Card className="h-full overflow-hidden border-accent/30 bg-card transition-all duration-200 hover:border-accent/50">
        <CardContent className="flex h-full flex-col items-center p-7">
          <p className="mb-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {ui.dashboard.lifeScore}
          </p>
          <CircularProgress value={userProfile.lifeScore} size={180} strokeWidth={10}>
            <motion.span
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="text-5xl font-bold tracking-tight text-foreground"
            >
              {userProfile.lifeScore}
            </motion.span>
          </CircularProgress>
          <div className="mt-6 flex items-center gap-2">
            <TrendIndicator
              direction={diff >= 0 ? "up" : "down"}
              value={Math.abs(diff)}
            />
            <span className="text-sm text-muted-foreground">
              {ui.dashboard.fromLastWeek}
            </span>
          </div>
          <p className="mt-4 text-center text-sm leading-5 text-muted-foreground">
            Твой score отражает баланс по всем сферам жизни.
          </p>
          <div className="mt-6 w-full rounded-xl bg-muted/40 p-4">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">До {nextLevel} score</span>
              <span className="font-medium text-foreground">
                {xpRemaining} XP
              </span>
            </div>
            <Progress value={progressToNext} className="h-2" />
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
            <ArrowUpRight className="h-3.5 w-3.5 text-success" />
            <span>{ui.dashboard.bestMonth}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
