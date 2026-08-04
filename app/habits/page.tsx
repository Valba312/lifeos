import { ComingSoon } from "@/components/shared/coming-soon";
import { ui } from "@/lib/i18n/ru";

export default function HabitsPage() {
  return (
    <ComingSoon
      title={ui.comingSoon.habits.title}
      description={ui.comingSoon.habits.description}
    />
  );
}
