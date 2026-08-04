import { ComingSoon } from "@/components/shared/coming-soon";
import { ui } from "@/lib/i18n/ru";

export default function JournalPage() {
  return (
    <ComingSoon
      title={ui.comingSoon.journal.title}
      description={ui.comingSoon.journal.description}
    />
  );
}
