import { DeveloperBlueprint } from "../components/DeveloperBlueprint";
import { useTranslation } from "../context/TranslationContext";
import { PageRoute } from "../types";

interface DeveloperKitPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function DeveloperKitPage({ onNavigate }: DeveloperKitPageProps) {
  const { t } = useTranslation();
  return (
    <div className="pt-10 sm:pt-14">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-ink-subtle flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="hover:text-ink underline underline-offset-2 cursor-pointer"
          >
            {t("Home")}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{t("Developer Kit")}</span>
        </nav>
      </div>
      <DeveloperBlueprint />
    </div>
  );
}
