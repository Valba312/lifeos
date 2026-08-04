"use client";

import { motion } from "framer-motion";
import { Flame, Target, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useLifeStore } from "@/store/use-life-store";
import { formatDate, getGreeting } from "@/lib/utils";
import { habits, userProfile } from "@/data/mock-data";
import { motionConfig } from "@/lib/animations";

export function Greeting() {
  const greeting = getGreeting();
  const date = formatDate();
  const focusTasks = useLifeStore((state) => state.focusTasks);
  const diff = userProfile.lifeScore - userProfile.previousLifeScore;
  const openTasks = focusTasks.filter((task) => !task.completed).length;
  const bestStreak = Math.max(0, ...habits.map((habit) => habit.streak));
  const brief = [
    {
      icon: TrendingUp,
      text:
        diff >= 0
          ? `Ты на +${diff} пункта выше прошлой недели.`
          : `Ты на ${Math.abs(diff)} пункта ниже прошлой недели.`,
      tone: diff >= 0 ? "text-success" : "text-warning",
    },
    {
      icon: Target,
      text:
        openTasks > 0
          ? `Закрой ${Math.min(openTasks, 3)} миссии дня, чтобы усилить Life Score.`
          : "Миссии дня закрыты. День уже работает на тебя.",
      tone: "text-accent",
    },
    {
      icon: Flame,
      text: `Лучшая серия привычек сейчас ${bestStreak} дней.`,
      tone: "text-warning",
    },
  ];

  return (
    <motion.div {...motionConfig} className="space-y-5">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          {greeting},{" "}
          <span className="text-gradient">{userProfile.name}</span>
        </h1>
        <p className="mt-2 text-muted-foreground">{date}</p>
      </div>

      <Card className="overflow-hidden border-border/80 bg-card/80">
        <CardContent className="grid gap-3 p-4 md:grid-cols-3">
          {brief.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-start gap-3 rounded-xl bg-muted/30 p-3 transition-colors duration-200 hover:bg-muted/50"
              >
                <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${item.tone}`} />
                <p className="text-sm leading-5 text-foreground">{item.text}</p>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </motion.div>
  );
}
