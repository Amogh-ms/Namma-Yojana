import { useMemo, useState } from "react";
import { Search, ExternalLink, X, Check, MessageSquareText } from "lucide-react";
import { KARNATAKA_SCHEMES, SCHEME_CATEGORIES } from "../data/schemes";
import { LanguageCode, Scheme, SchemeCategory } from "../types";

interface SchemeDirectoryProps {
  language: LanguageCode;
  checkedDocs: Record<string, boolean>;
  onToggleDoc: (key: string) => void;
  onAskAboutScheme: (scheme: Scheme) => void;
}

export function SchemeDirectory({
  language,
  checkedDocs,
  onToggleDoc,
  onAskAboutScheme,
}: SchemeDirectoryProps) {
  const [category, setCategory] = useState<SchemeCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  const preferKannada = language === "kn-IN" || language === "auto";

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KARNATAKA_SCHEMES.filter((s) => {
      const matchesCat = category === "All" || s.category === category;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        s.titleEn.toLowerCase().includes(q) ||
        s.titleKn.toLowerCase().includes(q) ||
        s.descriptionEn.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.level.toLowerCase().includes(q)
      );
    });
  }, [category, searchQuery]);

  return (
    <section id="schemes" className="scroll-mt-20 py-14 sm:py-20 border-b border-line">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
              Verified Reference Index · 12 Schemes
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
              {preferKannada
                ? "ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಪ್ರಮುಖ ಯೋಜನೆಗಳು"
                : "Karnataka & Central Welfare Schemes"}
            </h2>
            <p className="text-base text-ink-muted mt-2">
              Browse benefits, check off the documents you already have ready, and ask the voice
              assistant for step-by-step guidance.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scheme name..."
              className="w-full bg-surface border border-line-strong rounded-md pl-10 pr-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Scheme categories"
          className="flex flex-wrap items-center gap-1 p-1 bg-surface-muted rounded-lg mb-8 w-fit max-w-full"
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
                  active
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Editorial Catalog Grid */}
        {filteredSchemes.length === 0 ? (
          <div className="py-12 text-center border border-line rounded-lg bg-surface text-ink-muted">
            No schemes matched &ldquo;{searchQuery}&rdquo;. Try clearing your search or choosing
            &ldquo;All&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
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
                    <div className="flex items-center gap-2 text-xs text-ink-subtle mb-2">
                      <span>{scheme.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{scheme.category}</span>
                      {scheme.helpline && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">Helpline {scheme.helpline}</span>
                        </>
                      )}
                    </div>

                    <h3 className="text-xl font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
                      {preferKannada ? scheme.titleKn : scheme.titleEn}
                    </h3>
                    <p className="text-sm text-ink-subtle mt-0.5">
                      {preferKannada ? scheme.titleEn : scheme.titleKn}
                    </p>

                    <p className="text-sm text-ink-muted mt-3 leading-relaxed">
                      {preferKannada ? scheme.benefitSummaryKn : scheme.benefitSummaryEn}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-line flex items-baseline justify-between gap-3">
                    <span className="font-mono text-sm font-medium text-ink tabular-nums">
                      {scheme.benefitAmount}
                    </span>
                    <span className="text-xs text-ink-muted group-hover:text-accent transition-colors whitespace-nowrap">
                      {readyCount > 0
                        ? `${readyCount}/${scheme.documentsEn.length} docs ready →`
                        : "View details →"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Scheme Detail Modal with Persistent Document Checklist */}
      {selectedScheme && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="scheme-modal-title"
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
                  {selectedScheme.level} · {selectedScheme.category}
                  {selectedScheme.helpline ? ` · Helpline ${selectedScheme.helpline}` : ""}
                </p>
                <h3
                  id="scheme-modal-title"
                  className="text-2xl sm:text-3xl font-semibold text-ink leading-tight"
                >
                  {selectedScheme.titleKn}
                </h3>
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
                  Primary Benefit
                </span>
                <span className="font-mono text-lg font-medium text-accent tabular-nums">
                  {selectedScheme.benefitAmount}
                </span>
              </div>

              <div className="space-y-2 text-[15px] leading-relaxed text-ink">
                <p>{selectedScheme.descriptionKn}</p>
                <p className="text-ink-muted text-sm">{selectedScheme.descriptionEn}</p>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-ink mb-2.5">
                  Eligibility (ಅರ್ಹತೆ)
                </h4>
                <ul className="space-y-2 text-sm text-ink-muted">
                  {selectedScheme.eligibilityKn.map((item, idx) => (
                    <li key={idx} className="leading-relaxed border-b border-line pb-2 last:border-b-0">
                      <span className="text-ink block">{item}</span>
                      <span className="text-xs text-ink-subtle">
                        {selectedScheme.eligibilityEn[idx]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h4 className="text-sm font-semibold text-ink">
                    Document Checklist (ಅಗತ್ಯ ದಾಖಲೆಗಳು)
                  </h4>
                  <span className="text-xs text-ink-subtle">Saved on this device</span>
                </div>
                <div className="space-y-2">
                  {selectedScheme.documentsKn.map((docKn, idx) => {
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
                            {docKn}
                          </span>
                          <span className="block text-xs text-ink-subtle mt-0.5">
                            {selectedScheme.documentsEn[idx]}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-3 border-t border-line text-sm">
                <p className="text-ink-subtle text-xs uppercase tracking-wider mb-1">
                  Where to Apply
                </p>
                <p className="text-ink">{selectedScheme.applyWhereKn}</p>
                <p className="text-xs text-ink-muted mt-0.5">{selectedScheme.applyWhereEn}</p>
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
                <span>Ask Voice Agent</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
