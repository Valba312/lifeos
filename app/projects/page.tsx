import { ComingSoon } from "@/components/shared/coming-soon";
import { ui } from "@/lib/i18n/ru";

export default function ProjectsPage() {
  return (
    <ComingSoon
      title={ui.comingSoon.projects.title}
      description={ui.comingSoon.projects.description}
    />
  );
}
