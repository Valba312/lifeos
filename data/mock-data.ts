import type {
  FocusTask,
  Goal,
  Habit,
  LifeArea,
  Project,
  UserProfile,
  WeeklyDataPoint,
} from "@/types";
import { ui } from "@/lib/i18n/ru";

export const userProfile: UserProfile = {
  name: "Алексей",
  lifeScore: 82,
  previousLifeScore: 78,
};

export const lifeAreas: LifeArea[] = [
  {
    id: "work",
    name: "Работа",
    score: 85,
    progress: 78,
    trend: "up",
    trendValue: 4,
    icon: "Briefcase",
    color: "#4F46E5",
  },
  {
    id: "health",
    name: "Здоровье",
    score: 72,
    progress: 65,
    trend: "up",
    trendValue: 3,
    icon: "Heart",
    color: "#22C55E",
  },
  {
    id: "finance",
    name: "Финансы",
    score: 88,
    progress: 82,
    trend: "up",
    trendValue: 2,
    icon: "Wallet",
    color: "#F59E0B",
  },
  {
    id: "learning",
    name: "Обучение",
    score: 76,
    progress: 70,
    trend: "neutral",
    trendValue: 0,
    icon: "BookOpen",
    color: "#8B5CF6",
  },
  {
    id: "relationships",
    name: "Отношения",
    score: 80,
    progress: 75,
    trend: "down",
    trendValue: 2,
    icon: "Users",
    color: "#EC4899",
  },
  {
    id: "rest",
    name: "Отдых",
    score: 68,
    progress: 60,
    trend: "down",
    trendValue: 5,
    icon: "Moon",
    color: "#06B6D4",
  },
];

export const focusTasks: FocusTask[] = [
  {
    id: "1",
    title: "Завершить архитектурный обзор LifeOS",
    area: "Работа",
    priority: "high",
    completed: false,
  },
  {
    id: "2",
    title: "Утренняя тренировка — 45 мин силовой",
    area: "Здоровье",
    priority: "high",
    completed: false,
  },
  {
    id: "3",
    title: "Проверить месячный бюджет и инвестиции",
    area: "Финансы",
    priority: "medium",
    completed: false,
  },
];

export const goals: Goal[] = [
  {
    id: "1",
    title: "Запустить MVP LifeOS",
    description: "Выпустить production-ready персональную ОС",
    progress: 72,
    targetDate: "2026-03-15",
    area: "Работа",
  },
  {
    id: "2",
    title: "Пробежать полумарафон",
    description: "21,1 км быстрее 2 часов",
    progress: 45,
    targetDate: "2026-06-01",
    area: "Здоровье",
  },
  {
    id: "3",
    title: "Подушка безопасности — 6 месяцев",
    description: "Сформировать финансовую защиту",
    progress: 83,
    targetDate: "2026-04-30",
    area: "Финансы",
  },
  {
    id: "4",
    title: "Прочитать 24 книги за год",
    description: "Одна книга каждые две недели",
    progress: 33,
    targetDate: "2026-12-31",
    area: "Обучение",
  },
];

export const habits: Habit[] = [
  {
    id: "1",
    name: "Утренняя медитация",
    icon: "Brain",
    streak: 14,
    completedToday: true,
    weekProgress: [true, true, true, true, true, false, true],
  },
  {
    id: "2",
    name: "Тренировка",
    icon: "Dumbbell",
    streak: 7,
    completedToday: false,
    weekProgress: [true, true, false, true, true, true, false],
  },
  {
    id: "3",
    name: "Читать 30 минут",
    icon: "BookOpen",
    streak: 21,
    completedToday: true,
    weekProgress: [true, true, true, true, true, true, true],
  },
  {
    id: "4",
    name: "Дневник",
    icon: "PenLine",
    streak: 5,
    completedToday: false,
    weekProgress: [true, false, true, true, false, true, false],
  },
  {
    id: "5",
    name: "Без соцсетей",
    icon: "Smartphone",
    streak: 3,
    completedToday: true,
    weekProgress: [false, true, true, false, true, true, true],
  },
];

export const projects: Project[] = [
  {
    id: "1",
    name: "LifeOS",
    description: "Персональная операционная система для управления жизнью",
    progress: 72,
    status: "active",
    area: "Работа",
    dueDate: "2026-03-15",
  },
  {
    id: "2",
    name: "Ремонт дома",
    description: "Переделка кухни и гостиной",
    progress: 35,
    status: "active",
    area: "Отдых",
    dueDate: "2026-08-01",
  },
  {
    id: "3",
    name: "Инвестиционный портфель",
    description: "Диверсификация и оптимизация активов",
    progress: 60,
    status: "active",
    area: "Финансы",
    dueDate: "2026-05-01",
  },
];

export const weeklyAnalytics: WeeklyDataPoint[] = [
  { day: "Пн", score: 78, productivity: 82, wellness: 74 },
  { day: "Вт", score: 81, productivity: 85, wellness: 76 },
  { day: "Ср", score: 79, productivity: 80, wellness: 78 },
  { day: "Чт", score: 84, productivity: 88, wellness: 79 },
  { day: "Пт", score: 82, productivity: 86, wellness: 77 },
  { day: "Сб", score: 76, productivity: 70, wellness: 82 },
  { day: "Вс", score: 80, productivity: 75, wellness: 85 },
];

export const navItems = [
  { label: ui.nav.dashboard, href: "/", icon: "LayoutDashboard" },
  { label: ui.nav.today, href: "/today", icon: "Sun" },
  { label: ui.nav.goals, href: "/goals", icon: "Target" },
  { label: ui.nav.projects, href: "/projects", icon: "FolderKanban" },
  { label: ui.nav.habits, href: "/habits", icon: "Repeat" },
  { label: ui.nav.health, href: "/health", icon: "Heart" },
  { label: ui.nav.finance, href: "/finance", icon: "Wallet" },
  { label: ui.nav.journal, href: "/journal", icon: "BookMarked" },
  { label: ui.nav.analytics, href: "/analytics", icon: "BarChart3" },
  { label: ui.nav.settings, href: "/settings", icon: "Settings" },
];
