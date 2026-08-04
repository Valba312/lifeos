import { ComingSoon } from "@/components/shared/coming-soon";
import { ui } from "@/lib/i18n/ru";

export default function FinancePage() {
  return (
    <ComingSoon
      title={ui.comingSoon.finance.title}
      description={ui.comingSoon.finance.description}
    />
  );
}
