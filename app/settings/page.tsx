import { ComingSoon } from "@/components/shared/coming-soon";
import { ui } from "@/lib/i18n/ru";

export default function SettingsPage() {
  return (
    <ComingSoon
      title={ui.comingSoon.settings.title}
      description={ui.comingSoon.settings.description}
    />
  );
}
