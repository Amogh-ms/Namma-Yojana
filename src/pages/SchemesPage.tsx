import { useMemo, useState } from "react";
import { Search, ExternalLink, X, Check, MessageSquareText } from "lucide-react";
import { KARNATAKA_SCHEMES, SCHEME_CATEGORIES } from "../data/schemes";
import { useTranslation } from "../context/TranslationContext";
import { DailyUpdatesSection } from "../components/DailyUpdatesSection";
import { LanguageCode, PageRoute, Scheme, SchemeCategory, SchemeLevel } from "../types";

interface SchemesPageProps {
  language: LanguageCode;
  checkedDocs: Record<string, boolean>;
  onToggleDoc: (key: string) => void;
  onAskAboutScheme: (scheme: Scheme) => void;
  onNavigate: (page: PageRoute) => void;
}

const LEVELS: Array<"All Levels" | SchemeLevel> = [
  "All Levels",
  "Karnataka State",
  "Central Scheme",
  "Joint Scheme",
];

export function SchemesPage({
  language,
  checkedDocs,
  onToggleDoc,
  onAskAboutScheme,
  onNavigate,
}: SchemesPageProps) {
  const [category, setCategory] = useState<SchemeCategory>("All");
  const [level, setLevel] = useState<"All Levels" | SchemeLevel>("All Levels");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const { t, effectiveLang } = useTranslation();

  const preferKannada = effectiveLang === "kn-IN";

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KARNATAKA_SCHEMES.filter((s) => {
      const matchesCat = category === "All" || s.category === category;
      const matchesLevel = level === "All Levels" || s.level === level;
      if (!matchesCat || !matchesLevel) return false;
      if (!q) return true;
      return (
        s.titleEn.toLowerCase().includes(q) ||
        s.titleKn.toLowerCase().includes(q) ||
        s.descriptionEn.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.level.toLowerCase().includes(q)
      );
    });
  }, [category, level, searchQuery]);

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-ink-subtle mb-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="hover:text-ink underline underline-offset-2 cursor-pointer"
          >
            {t("Home")}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{t("Schemes Directory")}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-line mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
              {t("Official Scheme Index")}
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-ink tracking-tight">
              {t("Karnataka & Central Welfare Schemes")}
            </h1>
            <p className="text-base text-ink-muted mt-3 leading-relaxed">
              {t("Filter by department or government level, check off required documents before visiting Gram One or Seva Sindhu, and open any scheme inside the voice chatbot.")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <select
              aria-label="Filter by government level"
              value={level}
              onChange={(e) => setLevel(e.target.value as "All Levels" | SchemeLevel)}
              className="bg-surface border border-line-strong rounded-md px-3 py-2.5 text-sm text-ink cursor-pointer focus:outline-none focus:border-accent"
            >
              {LEVELS.map((l) => (
                <option key={l} value={l}>
                  {t(l)}
                </option>
              ))}
            </select>

            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("Search scheme name...")}
                className="w-full bg-surface border border-line-strong rounded-md pl-10 pr-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent"
              />
            </div>
          </div>
        </div>

        {/* Daily Live Government Updates Strip */}
        <DailyUpdatesSection language={language} compact />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Scheme categories"
            className="flex flex-wrap items-center gap-1 p-1 bg-surface-muted rounded-lg"
          >
            {SCHEME_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? "bg-surface text-ink shadow-xs" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {t(cat)}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-ink-subtle tabular-nums">
            {t("Showing")} {filteredSchemes.length} / {KARNATAKA_SCHEMES.length} {t("schemes")}
          </p>
        </div>

        {/* Scheme Cards */}
        {filteredSchemes.length === 0 ? (
          <div className="py-12 text-center border border-line rounded-xl bg-surface text-ink-muted">
            {t("No schemes matched your filters. Try clearing your search or choosing All.")}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {filteredSchemes.map((scheme) => {
              const readyCount = scheme.documentsEn.filter(
                (_, idx) => checkedDocs[`${scheme.id}-${idx}`]
              ).length;

              return (
                <article
                  key={scheme.id}
                  onClick={() => setSelectedScheme(scheme)}
                  className="group border-t border-line-strong pt-5 pb-2 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-ink-subtle mb-2">
                      <span>{t(scheme.level)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{t(scheme.category)}</span>
                      {scheme.helpline && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {t("Helpline")} {scheme.helpline}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="text-xl font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
                      {preferKannada ? scheme.titleKn : t(scheme.titleEn)}
                    </h2>
                    <p className="text-sm text-ink-subtle mt-0.5">
                      {scheme.titleEn}
                    </p>

                    <p className="text-sm text-ink-muted mt-3 leading-relaxed">
                      {preferKannada ? scheme.benefitSummaryKn : t(scheme.benefitSummaryEn)}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-line flex items-baseline justify-between gap-3">
                    <span className="font-mono text-sm font-medium text-ink tabular-nums">
                      {t(scheme.benefitAmount)}
                    </span>
                    <span className="text-xs text-ink-muted group-hover:text-accent transition-colors whitespace-nowrap">
                      {readyCount > 0
                        ? `${readyCount}/${scheme.documentsEn.length} ${t("docs ready")} →`
                        : `${t("Open details")} →`}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Scheme Detail Modal */}
      {selectedScheme && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="scheme-page-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-ink/45 backdrop-blur-[2px]"
          onClick={() => setSelectedScheme(null)}
        >
          <div
            className="bg-surface border border-line rounded-xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-line">
              <div>
                <p className="text-xs text-ink-subtle mb-1.5">
                  {t(selectedScheme.level)} · {t(selectedScheme.category)}
                  {selectedScheme.helpline ? ` · ${t("Helpline")} ${selectedScheme.helpline}` : ""}
                </p>
                <h2
                  id="scheme-page-modal-title"
                  className="text-2xl sm:text-3xl font-semibold text-ink leading-tight"
                >
                  {preferKannada ? selectedScheme.titleKn : t(selectedScheme.titleEn)}
                </h2>
                <p className="text-base text-ink-muted mt-0.5">{selectedScheme.titleEn}</p>
              </div>
              <button
                type="button"
                aria-label="Close scheme details"
                onClick={() => setSelectedScheme(null)}
                className="p-2 text-ink-muted hover:text-ink rounded-md hover:bg-surface-muted transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="py-5 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <span className="text-xs uppercase tracking-wider text-ink-subtle font-medium">
                  {t("Primary Benefit")}
                </span>
                <span className="font-mono text-lg font-medium text-accent tabular-nums">
                  {t(selectedScheme.benefitAmount)}
                </span>
              </div>

              <div className="space-y-2 text-[15px] leading-relaxed text-ink">
                <p>{preferKannada ? selectedScheme.descriptionKn : t(selectedScheme.descriptionEn)}</p>
                <p className="text-ink-muted text-xs">{selectedScheme.descriptionEn}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-ink mb-2.5">{t("Eligibility")}</h3>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {(preferKannada ? selectedScheme.eligibilityKn : selectedScheme.eligibilityEn).map(
                    (item, idx) => (
                      <li
                        key={idx}
                        className="leading-relaxed border-b border-line pb-2 last:border-b-0"
                      >
                        <span className="text-ink block">{preferKannada ? item : t(item)}</span>
                        {effectiveLang !== "en-IN" && (
                          <span className="text-xs text-ink-subtle">
                            {selectedScheme.eligibilityEn[idx]}
                          </span>
                        )}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h3 className="text-sm font-semibold text-ink">{t("Document Checklist")}</h3>
                  <span className="text-xs text-ink-subtle">{t("Saved locally")}</span>
                </div>
                <div className="space-y-2">
                  {(preferKannada ? selectedScheme.documentsKn : selectedScheme.documentsEn).map(
                    (docItem, idx) => {
                      const key = `${selectedScheme.id}-${idx}`;
                      const isChecked = !!checkedDocs[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => onToggleDoc(key)}
                          className={`w-full text-left flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                            isChecked
                              ? "bg-forest-soft border-forest/30 text-ink"
                              : "bg-canvas border-line hover:border-line-strong text-ink"
                          }`}
                        >
                          <span
                            className={`mt-0.5 w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 ${
                              isChecked
                                ? "bg-forest border-forest text-white"
                                : "border-ink-subtle bg-surface"
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3" aria-hidden="true" />}
                          </span>
                          <span className="text-sm">
                            <span className={isChecked ? "line-through text-ink-muted" : "text-ink"}>
                              {preferKannada ? docItem : t(docItem)}
                            </span>
                            {effectiveLang !== "en-IN" && (
                              <span className="block text-xs text-ink-subtle mt-0.5">
                                {selectedScheme.documentsEn[idx]}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-line text-sm">
                <p className="text-ink-subtle text-xs uppercase tracking-wider mb-1">
                  {t("Where to Apply")}
                </p>
                <p className="text-ink">
                  {preferKannada ? selectedScheme.applyWhereKn : t(selectedScheme.applyWhereEn)}
                </p>
                {effectiveLang !== "en-IN" && (
                  <p className="text-xs text-ink-muted mt-0.5">{selectedScheme.applyWhereEn}</p>
                )}
              </div>
            </div>

            <div className="pt-5 border-t border-line flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <a
                href={selectedScheme.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-ink border border-line-strong rounded-md hover:bg-surface-muted transition-colors whitespace-nowrap"
              >
                <span>{selectedScheme.portalLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => {
                  const target = selectedScheme;
                  setSelectedScheme(null);
                  onAskAboutScheme(target);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors whitespace-nowrap cursor-pointer"
              >
                <MessageSquareText className="w-4 h-4" aria-hidden="true" />
                <span>{t("Ask Voice Chatbot")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
