"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Battery,
  Check,
  Clock,
  Flame,
  Heart,
  Moon,
  Plus,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CircularProgress } from "@/components/shared/circular-progress";
import { SectionHeader } from "@/components/shared/section-header";
import { useLifeStore } from "@/store/use-life-store";
import { cn, formatDate, getGreeting } from "@/lib/utils";
import { habits as initialHabits } from "@/data/mock-data";

type TimelineItem = {
  id: string;
  time: string;
  title: string;
};

type Reflection = {
  wentWell: string;
  improve: string;
  grateful: string;
};

type EnergyState = {
  energy: number;
  mood: number;
  stress: number;
  focus: number;
};

const defaultTimeline: TimelineItem[] = [
  { id: "1", time: "08:00", title: "Утренний ритуал" },
  { id: "2", time: "09:00", title: "Глубокая работа" },
  { id: "3", time: "13:00", title: "Обед и прогулка" },
  { id: "4", time: "18:00", title: "Зал" },
  { id: "5", time: "20:00", title: "Проект LifeOS" },
  { id: "6", time: "22:30", title: "Рефлексия" },
];

const tomorrowTasks = [
  "Разобрать недельные цели",
  "Силовая тренировка 45 минут",
  "Запланировать deep work блок",
];

const taskReward = {
  high: { xp: 8, score: 3, duration: "50 мин" },
  medium: { xp: 5, score: 2, duration: "30 мин" },
  low: { xp: 3, score: 1, duration: "15 мин" },
};

const priorityVariant = {
  high: "danger" as const,
  medium: "warning" as const,
  low: "secondary" as const,
};

const inputClass =
  "rounded-xl border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-accent";

function useStoredState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState(initialValue);

  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        setValue(JSON.parse(saved) as T);
      } catch {
        localStorage.removeItem(key);
      }
    }
  }, [key]);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}

function TodayCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "h-full overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-border/80 hover:bg-card/90",
        className
      )}
    >
      {children}
    </Card>
  );
}

function MetricCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <TodayCard>
      <CardContent className="flex items-center gap-3 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-lg font-semibold tracking-tight">{value}</p>
        </div>
      </CardContent>
    </TodayCard>
  );
}

function MorningBrief({ potentialScore }: { potentialScore: number }) {
  const completedYesterday = 5;
  const items = [
    { icon: Moon, text: "Ты спал 7ч 40м", tone: "text-accent" },
    {
      icon: Check,
      text: `Вчера закрыто ${completedYesterday} задач`,
      tone: "text-success",
    },
    {
      icon: Target,
      text: `Сегодня может дать +${potentialScore} к Life Score`,
      tone: "text-warning",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-5"
    >
      <div>
        <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
          {getGreeting()}, Алексей
        </h1>
        <p className="mt-2 text-muted-foreground">{formatDate()}</p>
      </div>
      <TodayCard className="border-accent/20">
        <CardContent className="grid gap-3 p-4 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.text}
                className="flex items-start gap-3 rounded-xl bg-muted/30 p-3"
              >
                <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", item.tone)} />
                <p className="text-sm leading-5">{item.text}</p>
              </div>
            );
          })}
        </CardContent>
      </TodayCard>
    </motion.section>
  );
}

function TodaysMission() {
  const { focusTasks, toggleFocusTask } = useLifeStore();
  const mission = focusTasks.slice(0, 3);

  return (
    <section>
      <SectionHeader
        title="Миссия дня"
        description="Три действия, которые сделают сегодняшний день сильнее."
        className="mb-4"
      />
      <TodayCard>
        <CardContent className="p-0">
          <ul className="divide-y divide-border">
            {mission.map((task, index) => {
              const reward = taskReward[task.priority];

              return (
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
                    <span
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-200",
                        task.completed
                          ? "border-success bg-success text-white"
                          : "border-muted-foreground/40 text-transparent hover:border-accent"
                      )}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block text-sm font-medium transition-all",
                          task.completed
                            ? "text-muted-foreground line-through"
                            : "text-foreground"
                        )}
                      >
                        {task.title}
                      </span>
                      <span className="mt-2 flex flex-wrap items-center gap-2">
                        <Badge variant="outline">{task.area}</Badge>
                        <Badge variant={priorityVariant[task.priority]}>
                          {task.priority === "high"
                            ? "Высокий"
                            : task.priority === "medium"
                              ? "Средний"
                              : "Низкий"}
                        </Badge>
                        <span className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          {reward.duration}
                        </span>
                      </span>
                    </span>
                    <span className="grid shrink-0 gap-1 text-right text-xs">
                      <span className="rounded-lg bg-success/15 px-2 py-1 font-medium text-success">
                        +{reward.xp} XP
                      </span>
                      <span className="rounded-lg bg-accent/15 px-2 py-1 font-medium text-accent">
                        +{reward.score} Score
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>
        </CardContent>
      </TodayCard>
    </section>
  );
}

function DailyTimeline() {
  const [timeline, setTimeline] = useStoredState(
    "lifeos.today.timeline",
    defaultTimeline
  );

  return (
    <section>
      <SectionHeader
        title="Дневной план"
        description="Редактируй день без лишнего планировщика."
        className="mb-4"
        action={
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              setTimeline([
                ...timeline,
                { id: crypto.randomUUID(), time: "16:00", title: "Новый блок" },
              ])
            }
          >
            <Plus className="h-4 w-4" />
            Блок
          </Button>
        }
      />
      <TodayCard>
        <CardContent className="space-y-3 p-5">
          {timeline.map((item) => (
            <div key={item.id} className="grid grid-cols-[82px_1fr] gap-3">
              <input
                aria-label="Время"
                type="time"
                value={item.time}
                onChange={(event) =>
                  setTimeline(
                    timeline.map((slot) =>
                      slot.id === item.id
                        ? { ...slot, time: event.target.value }
                        : slot
                    )
                  )
                }
                className={inputClass}
              />
              <input
                aria-label="Событие"
                value={item.title}
                onChange={(event) =>
                  setTimeline(
                    timeline.map((slot) =>
                      slot.id === item.id
                        ? { ...slot, title: event.target.value }
                        : slot
                    )
                  )
                }
                className={inputClass}
              />
            </div>
          ))}
        </CardContent>
      </TodayCard>
    </section>
  );
}

function HabitsToday() {
  const { habits, toggleHabit } = useLifeStore();
  const visibleHabits = habits.length > 0 ? habits : initialHabits;

  return (
    <section>
      <SectionHeader
        title="Привычки сегодня"
        description="Маленькие действия, которые создают стабильность."
        className="mb-4"
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {visibleHabits.slice(0, 6).map((habit) => {
          const progress =
            (habit.weekProgress.filter(Boolean).length / habit.weekProgress.length) *
            100;

          return (
            <TodayCard key={habit.id}>
              <CardContent className="flex items-center gap-4 p-4">
                <CircularProgress value={progress} size={64} strokeWidth={6}>
                  <span className="text-xs font-semibold">
                    {Math.round(progress)}%
                  </span>
                </CircularProgress>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium">{habit.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                    <Flame className="h-3.5 w-3.5 text-warning" />
                    {habit.streak} дней подряд
                  </p>
                </div>
                <Button
                  size="icon"
                  variant={habit.completedToday ? "default" : "outline"}
                  onClick={() => toggleHabit(habit.id)}
                  aria-label={`Отметить привычку ${habit.name}`}
                >
                  <Check className="h-4 w-4" />
                </Button>
              </CardContent>
            </TodayCard>
          );
        })}
      </div>
    </section>
  );
}

function EnergyPanel() {
  const [energy, setEnergy] = useStoredState<EnergyState>(
    "lifeos.today.energy",
    { energy: 72, mood: 78, stress: 34, focus: 81 }
  );
  const rows = [
    ["energy", "Энергия", Battery],
    ["mood", "Настроение", Heart],
    ["stress", "Стресс", Zap],
    ["focus", "Фокус", Target],
  ] as const;

  return (
    <section>
      <SectionHeader
        title="Состояние"
        description="Позже эти данные будут влиять на AI-рекомендации."
        className="mb-4"
      />
      <TodayCard>
        <CardContent className="space-y-5 p-5">
          {rows.map(([key, label, Icon]) => (
            <div key={key}>
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium">
                  <Icon className="h-4 w-4 text-accent" />
                  {label}
                </span>
                <span className="text-sm text-muted-foreground">
                  {energy[key]}%
                </span>
              </div>
              <input
                aria-label={label}
                type="range"
                min={0}
                max={100}
                value={energy[key]}
                onChange={(event) =>
                  setEnergy({ ...energy, [key]: Number(event.target.value) })
                }
                className="h-2 w-full accent-accent"
              />
            </div>
          ))}
        </CardContent>
      </TodayCard>
    </section>
  );
}

function EveningReflection() {
  const [reflection, setReflection] = useStoredState<Reflection>(
    "lifeos.today.reflection",
    {
      wentWell: "Удержал фокус на главной задаче утром.",
      improve: "Оставить меньше контекстных переключений после обеда.",
      grateful: "За спокойный вечер и прогресс в LifeOS.",
    }
  );
  const fields = [
    ["wentWell", "Что сегодня получилось хорошо?"],
    ["improve", "Что можно улучшить?"],
    ["grateful", "За что ты благодарен?"],
  ] as const;

  return (
    <section>
      <SectionHeader
        title="Вечерняя рефлексия"
        description="Три ответа, чтобы закрыть день осознанно."
        className="mb-4"
      />
      <TodayCard>
        <CardContent className="grid gap-3 p-5">
          {fields.map(([key, label]) => (
            <label key={key} className="grid gap-2">
              <span className="text-sm font-medium">{label}</span>
              <textarea
                value={reflection[key]}
                onChange={(event) =>
                  setReflection({ ...reflection, [key]: event.target.value })
                }
                rows={3}
                className={cn(inputClass, "resize-none")}
              />
            </label>
          ))}
        </CardContent>
      </TodayCard>
    </section>
  );
}

function TodayStats() {
  const focusTasks = useLifeStore((state) => state.focusTasks);
  const completed = focusTasks.filter((task) => task.completed);
  const xpEarned = completed.reduce(
    (sum, task) => sum + taskReward[task.priority].xp,
    0
  );
  const scoreGained = completed.reduce(
    (sum, task) => sum + taskReward[task.priority].score,
    0
  );

  return (
    <section>
      <SectionHeader title="Статистика дня" className="mb-4" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <MetricCard label="Задачи" value={`${completed.length}/3`} icon={Check} />
        <MetricCard label="XP" value={`+${xpEarned}`} icon={Sparkles} />
        <MetricCard label="Life Score" value={`+${scoreGained}`} icon={Trophy} />
        <MetricCard label="Фокус" value="3ч 20м" icon={Target} />
        <MetricCard label="Экран" value="2ч 10м" icon={Clock} />
      </div>
    </section>
  );
}

function TomorrowPreview() {
  return (
    <section>
      <SectionHeader
        title="Завтра"
        description="Первые три задачи уже ждут своего окна."
        className="mb-4"
      />
      <TodayCard>
        <CardContent className="divide-y divide-border p-0">
          {tomorrowTasks.map((task, index) => (
            <div key={task} className="flex items-center gap-3 p-4">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-muted text-xs text-muted-foreground">
                {index + 1}
              </span>
              <p className="text-sm font-medium">{task}</p>
            </div>
          ))}
        </CardContent>
      </TodayCard>
    </section>
  );
}

export function TodayPage() {
  const focusTasks = useLifeStore((state) => state.focusTasks);
  const potentialScore = useMemo(
    () =>
      focusTasks
        .slice(0, 3)
        .filter((task) => !task.completed)
        .reduce((sum, task) => sum + taskReward[task.priority].score, 0),
    [focusTasks]
  );

  return (
    <div className="space-y-8">
      <MorningBrief potentialScore={potentialScore} />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 xl:col-span-7">
          <TodaysMission />
        </div>
        <div className="col-span-12 xl:col-span-5">
          <EnergyPanel />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-5">
          <DailyTimeline />
        </div>
        <div className="col-span-12 lg:col-span-7">
          <HabitsToday />
        </div>
      </div>

      <EveningReflection />
      <TodayStats />
      <TomorrowPreview />
    </div>
  );
}
