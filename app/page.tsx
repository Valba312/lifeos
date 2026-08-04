import { Greeting } from "@/features/dashboard/greeting";
import { LifeScore } from "@/features/dashboard/life-score";
import { XpPanel } from "@/features/dashboard/xp-panel";
import { LifeAreas } from "@/features/dashboard/life-areas";
import { TodaysFocus } from "@/features/dashboard/todays-focus";
import { GoalsSection } from "@/features/dashboard/goals-section";
import { HabitsSection } from "@/features/dashboard/habits-section";
import { WeeklyAnalytics } from "@/features/dashboard/weekly-analytics";
import { ProjectsSection } from "@/features/dashboard/projects-section";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <Greeting />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
          <LifeScore />
        </div>
        <div className="col-span-12 lg:col-span-5">
          <TodaysFocus />
        </div>
        <div className="col-span-12 lg:col-span-3">
          <XpPanel />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
          <LifeAreas />
        </div>
        <div className="col-span-12 lg:col-span-8">
          <GoalsSection />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-5">
          <HabitsSection />
        </div>
        <div className="col-span-12 lg:col-span-7">
          <WeeklyAnalytics />
        </div>
      </div>

      <ProjectsSection />
    </div>
  );
}
