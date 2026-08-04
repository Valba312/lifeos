export const ui = {
  app: {
    name: "LifeOS",
    title: "LifeOS — персональная операционная система",
    description:
      "Отслеживайте состояние своей жизни. Понимайте, где вы сейчас, куда идёте и что делать сегодня.",
  },
  nav: {
    dashboard: "Главная",
    today: "Сегодня",
    goals: "Цели",
    projects: "Проекты",
    habits: "Привычки",
    health: "Здоровье",
    finance: "Финансы",
    journal: "Дневник",
    analytics: "Аналитика",
    settings: "Настройки",
  },
  dashboard: {
    lifeScore: "Индекс жизни",
    fromLastWeek: "с прошлой недели",
    bestMonth: "На пути к лучшему месяцу",
    lifeAreas: "Сферы жизни",
    lifeAreasDesc: "Баланс по ключевым направлениям",
    progress: "прогресса",
    todaysFocus: "Фокус дня",
    todaysFocusDesc: "Три главных дела на сегодня",
    goals: "Цели",
    goalsDesc: "К чему вы стремитесь",
    habits: "Привычки",
    habitsDesc: "Ежедневные ритуалы с накопительным эффектом",
    weeklyAnalytics: "Аналитика за неделю",
    weeklyAnalyticsDesc: "Ваша динамика за последние 7 дней",
    projects: "Проекты",
    projectsDesc: "Активные инициативы во всех сферах",
    viewAll: "Смотреть все",
    progressLabel: "Прогресс",
  },
  chart: {
    lifeScore: "Индекс жизни",
    productivity: "Продуктивность",
    wellness: "Благополучие",
  },
  priority: {
    high: "высокий",
    medium: "средний",
    low: "низкий",
  },
  status: {
    active: "активный",
    paused: "на паузе",
    completed: "завершён",
  },
  sidebar: {
    lifeScore: "Индекс жизни",
  },
  comingSoon: {
    today: {
      title: "Сегодня",
      description:
        "Ежедневный командный центр — задачи, расписание и приоритеты в одном месте.",
    },
    goals: {
      title: "Цели",
      description:
        "Ставьте, отслеживайте и достигайте главного во всех сферах жизни.",
    },
    projects: {
      title: "Проекты",
      description:
        "Управляйте инициативами — прогресс, этапы и дедлайны.",
    },
    habits: {
      title: "Привычки",
      description:
        "Формируйте устойчивые ритуалы со streaks, аналитикой и мягкой дисциплиной.",
    },
    health: {
      title: "Здоровье",
      description:
        "Фитнес, сон, питание и wellness-метрики в одном месте.",
    },
    finance: {
      title: "Финансы",
      description:
        "Расходы, накопления, инвестиции и финансовые цели.",
    },
    journal: {
      title: "Дневник",
      description:
        "Рефлексия, осмысление и заметки о каждом дне.",
    },
    analytics: {
      title: "Аналитика",
      description:
        "Глубокие инсайты о паттернах, трендах и прогрессе.",
    },
    settings: {
      title: "Настройки",
      description:
        "Профиль, предпочтения и интеграции LifeOS.",
    },
  },
} as const;

export const dayLabelsShort = ["П", "В", "С", "Ч", "П", "С", "В"] as const;

export const chartDataKeyLabels: Record<string, string> = {
  score: ui.chart.lifeScore,
  productivity: ui.chart.productivity,
  wellness: ui.chart.wellness,
};
