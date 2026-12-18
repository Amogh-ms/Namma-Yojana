import { getUiText } from "../data/translations";
import { useTranslation } from "../context/TranslationContext";
import { LanguageCode, PageRoute } from "../types";

interface TopBarProps {
  currentPage: PageRoute;
  language: LanguageCode;
  onNavigate: (page: PageRoute) => void;
}

export function TopBar({ currentPage, language, onNavigate }: TopBarProps) {
  const t = getUiText(language);
  const { t: tx } = useTranslation();
  const navItems: Array<{ id: PageRoute; label: string }> = [
    { id: "home", label: t.nav.home },
    { id: "schemes", label: t.nav.schemes },
    { id: "eligibility", label: t.nav.eligibility },
    { id: "centers", label: t.nav.centers },
    { id: "voice", label: t.nav.liveVoice },
  ];

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#/home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          className="font-editorial text-xl font-semibold tracking-tight text-ink whitespace-nowrap shrink-0"
        >
          {tx("Namma Yojana")}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-ink-muted"
        >
          {navItems.map((item) => {
            const active = currentPage === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? "text-ink border-accent font-semibold"
                    : "border-transparent hover:text-ink hover:border-line-strong"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onNavigate("voice")}
            className="px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {t.nav.askChatbot}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden border-t border-line px-4 py-2 flex items-center gap-4 overflow-x-auto text-xs font-medium text-ink-muted"
      >
        {navItems.map((item) => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 cursor-pointer ${
                active ? "text-ink border-accent font-semibold" : "border-transparent"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
