import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { FocusTask, Goal, Habit } from "@/types";
import {
  focusTasks as initialTasks,
  goals as initialGoals,
  habits as initialHabits,
} from "@/data/mock-data";

interface LifeStore {
  focusTasks: FocusTask[];
  goals: Goal[];
  habits: Habit[];
  addGoal: (goal: Omit<Goal, "id" | "progress">) => void;
  toggleFocusTask: (id: string) => void;
  toggleHabit: (id: string) => void;
}

export const useLifeStore = create<LifeStore>()(
  persist(
    (set) => ({
      focusTasks: initialTasks,
      goals: initialGoals,
      habits: initialHabits,
      addGoal: (goal) =>
        set((state) => ({
          goals: [
            {
              ...goal,
              id: crypto.randomUUID(),
              progress: 0,
            },
            ...state.goals,
          ],
        })),
      toggleFocusTask: (id) =>
        set((state) => ({
          focusTasks: state.focusTasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
          ),
        })),
      toggleHabit: (id) =>
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id
              ? { ...habit, completedToday: !habit.completedToday }
              : habit
          ),
        })),
    }),
    { name: "lifeos" }
  )
);
