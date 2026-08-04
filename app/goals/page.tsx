"use client";

import { FormEvent } from "react";
import { Calendar, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { SectionHeader } from "@/components/shared/section-header";
import { useLifeStore } from "@/store/use-life-store";
import { formatShortDate } from "@/lib/utils";

export default function GoalsPage() {
  const { goals, addGoal } = useLifeStore();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = new FormData(form);
    const title = String(data.get("title") || "").trim();

    if (!title) {
      return;
    }

    addGoal({
      title,
      description: String(data.get("description") || "").trim(),
      area: String(data.get("area") || "Личное").trim() || "Личное",
      targetDate: String(data.get("targetDate")),
    });
    form.reset();
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Цели"
        description="Запиши цель, область и дату. Новые цели сохраняются в этом браузере."
      />

      <Card>
        <CardHeader>
          <CardTitle>Новая цель</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-3 md:grid-cols-4">
            <input
              name="title"
              required
              placeholder="Цель"
              className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-accent md:col-span-2"
            />
            <input
              name="area"
              placeholder="Область"
              className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-accent"
            />
            <input
              name="targetDate"
              type="date"
              required
              defaultValue={new Date().toISOString().slice(0, 10)}
              className="h-10 rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-accent"
            />
            <textarea
              name="description"
              placeholder="Описание"
              rows={3}
              className="rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent md:col-span-4"
            />
            <Button type="submit" className="md:col-span-4">
              <Plus className="h-4 w-4" />
              Добавить цель
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-3 lg:grid-cols-2">
        {goals.map((goal) => (
          <Card key={goal.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-sm font-medium">{goal.title}</h3>
                  {goal.description && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {goal.description}
                    </p>
                  )}
                </div>
                <span className="text-lg font-bold">{goal.progress}%</span>
              </div>
              <Progress value={goal.progress} className="mt-4 h-1.5" />
              <div className="mt-3 flex items-center justify-between">
                <Badge variant="outline">{goal.area}</Badge>
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatShortDate(goal.targetDate)}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
