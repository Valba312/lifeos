import { ComingSoon } from "@/components/shared/coming-soon";
import { ui } from "@/lib/i18n/ru";

export default function AnalyticsPage() {
  return (
    <ComingSoon
      title={ui.comingSoon.analytics.title}
      description={ui.comingSoon.analytics.description}
    />
  );
}
