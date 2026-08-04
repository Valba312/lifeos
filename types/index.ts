export type TrendDirection = "up" | "down" | "neutral";

export interface LifeArea {
  id: string;
  name: string;
  score: number;
  progress: number;
  trend: TrendDirection;
  trendValue: number;
  icon: string;
  color: string;
}

export interface FocusTask {
  id: string;
  title: string;
  area: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

export interface Goal {
  id: string;
  title: string;
  description: string;
  progress: number;
  targetDate: string;
  area: string;
}

export interface Habit {
  id: string;
  name: string;
  icon: string;
  streak: number;
  completedToday: boolean;
  weekProgress: boolean[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  progress: number;
  status: "active" | "paused" | "completed";
  area: string;
  dueDate: string;
}

export interface WeeklyDataPoint {
  day: string;
  score: number;
  productivity: number;
  wellness: number;
}

export interface UserProfile {
  name: string;
  lifeScore: number;
  previousLifeScore: number;
}

export type NavItem = {
  label: string;
  href: string;
  icon: string;
};
