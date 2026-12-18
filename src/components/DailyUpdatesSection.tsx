import { useCallback, useEffect, useState } from "react";
import {
  ExternalLink,
  RefreshCw,
  Globe,
  Calendar,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import { useTranslation } from "../context/TranslationContext";
import { DailyUpdatesResponse, LanguageCode } from "../types";

interface DailyUpdatesSectionProps {
  language: LanguageCode;
  compact?: boolean;
  onAskAboutUpdate?: (prompt: string) => void;
}

const OFFICIAL_GOV_WEBSITES = [
  {
    name: "Seva Sindhu Guarantees",
    domain: "sevasindhugs.karnataka.gov.in",
    url: "https://sevasindhugs.karnataka.gov.in",
    scope: "Gruha Lakshmi, Gruha Jyothi, Yuva Nidhi",
  },
  {
    name: "Seva Sindhu Citizen Services",
    domain: "sevasindhu.karnataka.gov.in",
    url: "https://sevasindhu.karnataka.gov.in",
    scope: "State Certificates & Welfare Services",
  },
  {
    name: "Ahara (Food & Civil Supplies)",
    domain: "ahara.kar.nic.in",
    url: "https://ahara.kar.nic.in",
    scope: "Anna Bhagya, BPL/APL Ration Cards",
  },
  {
    name: "Arogya Karnataka / AB-ArK",
    domain: "arogya.karnataka.gov.in",
    url: "https://arogya.karnataka.gov.in",
    scope: "Ayushman Bharat Health Coverage",
  },
  {
    name: "SSP Scholarship Portal",
    domain: "ssp.postmatric.karnataka.gov.in",
    url: "https://ssp.postmatric.karnataka.gov.in",
    scope: "Raitha Vidya Nidhi & Student Aid",
  },
  {
    name: "FRUITS Farmer Portal",
    domain: "fruits.karnataka.gov.in",
    url: "https://fruits.karnataka.gov.in",
    scope: "Farmer ID, Land & PM-Kisan Seeding",
  },
  {
    name: "Nadakacheri (Atalji Janasnehi)",
    domain: "nadakacheri.karnataka.gov.in",
    url: "https://nadakacheri.karnataka.gov.in",
    scope: "Sandhya Suraksha & Pension Certificates",
  },
  {
    name: "PM-Kisan Samman Nidhi",
    domain: "pmkisan.gov.in",
    url: "https://pmkisan.gov.in",
    scope: "Central ₹6,000/yr Farmer Support",
  },
  {
    name: "myScheme National Portal",
    domain: "myscheme.gov.in",
    url: "https://www.myscheme.gov.in",
    scope: "Central & State Scheme Discovery",
  },
  {
    name: "Press Information Bureau (PIB)",
    domain: "pib.gov.in",
    url: "https://pib.gov.in",
    scope: "Daily Official Govt Releases",
  },
];

const DAILY_STORAGE_PREFIX = "namma_yojana_daily_updates_v1_";

function readClientDailyCache(lang: string): DailyUpdatesResponse | null {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const raw = localStorage.getItem(`${DAILY_STORAGE_PREFIX}${lang}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as DailyUpdatesResponse;
    if (parsed && parsed.date === today && (parsed.items?.length > 0 || parsed.summary)) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function writeClientDailyCache(lang: string, payload: DailyUpdatesResponse) {
  try {
    localStorage.setItem(`${DAILY_STORAGE_PREFIX}${lang}`, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

export function DailyUpdatesSection({
  language,
  compact = false,
  onAskAboutUpdate,
}: DailyUpdatesSectionProps) {
  const { t, effectiveLang } = useTranslation();
  const [data, setData] = useState<DailyUpdatesResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadUpdates = useCallback(
    async (forceRefresh = false) => {
      if (!forceRefresh) {
        const cached = readClientDailyCache(effectiveLang);
        if (cached) {
          setData(cached);
          setError(null);
          return;
        }
      }

      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/daily-updates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            language: effectiveLang,
            forceRefresh,
          }),
        });
        const json = (await res.json()) as DailyUpdatesResponse & { error?: string };
        if (!res.ok) {
          throw new Error(json.error || "Could not load daily updates.");
        }
        setData(json);
        writeClientDailyCache(effectiveLang, json);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unable to reach official government web updates right now."
        );
      } finally {
        setLoading(false);
      }
    },
    [effectiveLang]
  );

  useEffect(() => {
    void loadUpdates(false);
  }, [language, loadUpdates]);

  const formattedUpdatedTime = data?.updatedAt
    ? new Date(data.updatedAt).toLocaleString(effectiveLang, {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  const displayItems = compact ? (data?.items ?? []).slice(0, 3) : data?.items ?? [];

  return (
    <section
      id="daily-updates"
      className={compact ? "mb-10 pb-8 border-b border-line" : "py-14 sm:py-20 border-b border-line bg-canvas"}
    >
      <div className={compact ? "" : "max-w-[1200px] mx-auto px-5 sm:px-8"}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t("Live Government Web Feed")}</span>
            </p>
            <h2 className={compact ? "text-2xl sm:text-3xl font-semibold text-ink tracking-tight" : "text-3xl sm:text-4xl font-semibold text-ink tracking-tight"}>
              {t("Daily Yojana Updates & Official Notices")}
            </h2>
            <p className="text-sm text-ink-muted mt-2 leading-relaxed">
              {t("Checked live from Karnataka and Central Government portals including Seva Sindhu, Ahara, PM-Kisan, myScheme, and PIB.")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {formattedUpdatedTime && (
              <span className="text-xs text-ink-subtle font-mono tabular-nums">
                {t("Updated")}: {formattedUpdatedTime}
              </span>
            )}
            <button
              type="button"
              onClick={() => void loadUpdates(true)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-ink bg-surface border border-line-strong hover:border-accent hover:text-accent rounded-md transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${loading ? "animate-spin text-accent" : ""}`}
                aria-hidden="true"
              />
              <span>{loading ? t("Checking Govt Portals...") : t("Refresh Today's Updates")}</span>
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 flex items-start gap-2.5 text-sm text-accent bg-accent-soft border border-accent/20 px-4 py-3 rounded-lg">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{t(error)}</span>
          </div>
        )}

        {loading && !data && (
          <div className="py-12 border border-line rounded-xl bg-surface flex flex-col items-center justify-center gap-2 text-sm text-ink-muted">
            <Loader2 className="w-5 h-5 animate-spin text-accent" aria-hidden="true" />
            <span>{t("Searching official government websites for today's updates...")}</span>
          </div>
        )}

        {displayItems.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayItems.map((item, idx) => (
              <article
                key={`${item.title}-${idx}`}
                className="bg-surface border border-line rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-line-strong transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium mb-2.5">
                    <span className="uppercase tracking-wider text-accent">
                      {item.category}
                    </span>
                    {item.date && (
                      <span className="font-mono text-ink-subtle tabular-nums">
                        {item.date}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-semibold text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2 text-xs">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-forest hover:underline underline-offset-2"
                    >
                      <span className="truncate max-w-[175px]">{item.portal}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-ink-subtle truncate max-w-[175px]">{item.portal}</span>
                  )}

                  {onAskAboutUpdate && (
                    <button
                      type="button"
                      onClick={() =>
                        onAskAboutUpdate(
                          `${item.title}: ${item.summary} (${item.portal})`
                        )
                      }
                      className="font-medium text-accent hover:text-accent-hover underline underline-offset-2 cursor-pointer whitespace-nowrap"
                    >
                      {t("Explain in Voice")}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {data && displayItems.length === 0 && data.summary && (
          <div className="bg-surface border border-line rounded-xl p-6 text-sm text-ink leading-relaxed whitespace-pre-wrap">
            {data.summary}
          </div>
        )}

        {/* Grounded Web Sources */}
        {data && data.sources && data.sources.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-subtle">
            <span className="font-medium uppercase tracking-wider text-ink-muted">
              {t("Verified Web Sources")}:
            </span>
            {data.sources.slice(0, compact ? 4 : 8).map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-2 hover:text-accent transition-colors"
              >
                <span className="max-w-[210px] truncate">
                  {src.title || src.url.replace(/^https?:\/\//, "").split("/")[0]}
                </span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        {/* Official Government Websites Directory (full mode) */}
        {!compact && (
          <div className="mt-10 pt-8 border-t border-line">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-4 h-4 text-accent" aria-hidden="true" />
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
                {t("Direct Access to Official Government Websites")}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {OFFICIAL_GOV_WEBSITES.map((site) => (
                <a
                  key={site.url}
                  href={site.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group bg-surface border border-line hover:border-accent rounded-lg p-3.5 transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <div className="flex items-start justify-between gap-1.5">
                      <span className="text-xs font-semibold text-ink group-hover:text-accent transition-colors leading-snug">
                        {t(site.name)}
                      </span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-ink-subtle group-hover:text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-[11px] text-ink-muted mt-1 leading-snug">
                      {t(site.scope)}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-ink-subtle truncate">
                    {site.domain}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
