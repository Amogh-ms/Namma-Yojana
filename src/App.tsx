import { useEffect, useState } from "react";
import { TopBar } from "./components/TopBar";
import { LanguageMenuBar } from "./components/LanguageMenuBar";
import { HomePage } from "./pages/HomePage";
import { SchemesPage } from "./pages/SchemesPage";
import { EligibilityPage } from "./pages/EligibilityPage";
import { CentersMapPage } from "./pages/CentersMapPage";
import { LiveVoicePage } from "./pages/LiveVoicePage";
import { PosterStudioPage } from "./pages/PosterStudioPage";
import { DeveloperKitPage } from "./pages/DeveloperKitPage";
import { CitizenProfile, LanguageCode, PageRoute, Scheme } from "./types";
import { TranslationProvider, useTranslation } from "./context/TranslationContext";

const STORAGE_DOCS_KEY = "namma_yojana_checked_docs_v1";
const STORAGE_LANG_KEY = "namma_yojana_lang_v1";
const VALID_PAGES: PageRoute[] = [
  "home",
  "schemes",
  "eligibility",
  "centers",
  "voice",
  "posters",
  "developers",
];

function readPageFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, "").split("?")[0].trim() as PageRoute;
  return VALID_PAGES.includes(raw) ? raw : "home";
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY) as LanguageCode | null;
      return saved || "kn-IN";
    } catch {
      return "kn-IN";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage quota errors
    }
  }, [language]);

  return (
    <TranslationProvider language={language}>
      <AppContent language={language} setLanguage={setLanguage} />
    </TranslationProvider>
  );
}

function AppContent({
  language,
  setLanguage,
}: {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
}) {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => readPageFromHash());
  const [citizenProfile, setCitizenProfile] = useState<CitizenProfile | null>(null);
  const [queuedPrompt, setQueuedPrompt] = useState<{ text: string; nonce: number } | null>(null);
  const [focusMicNonce, setFocusMicNonce] = useState(0);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_DOCS_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DOCS_KEY, JSON.stringify(checkedDocs));
    } catch {
      // Ignore storage quota errors
    }
  }, [checkedDocs]);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(readPageFromHash());
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener("gmp-quota-exceeded", onQuotaExceeded);
    return () => window.removeEventListener("gmp-quota-exceeded", onQuotaExceeded);
  }, []);

  function navigateTo(page: PageRoute) {
    setCurrentPage(page);
    if (window.location.hash !== `#/${page}`) {
      window.location.hash = `#/${page}`;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleQuickAsk(prompt: string) {
    setQueuedPrompt({ text: prompt, nonce: Date.now() });
    setFocusMicNonce((n) => n + 1);
    navigateTo("voice");
  }

  function handleToggleDoc(key: string) {
    setCheckedDocs((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function handleAskAboutScheme(scheme: Scheme) {
    const prompt =
      language === "kn-IN" || language === "auto"
        ? `${scheme.titleKn} (${scheme.titleEn}) ಯೋಜನೆಯ ಪ್ರಯೋಜನ, ಅರ್ಹತೆ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನವನ್ನು ಸುಲಭವಾಗಿ ತಿಳಿಸಿ.`
        : `Please explain ${scheme.titleEn} in simple words: who is eligible, benefits, required documents, and where to apply in Karnataka.`;

    setQueuedPrompt({ text: prompt, nonce: Date.now() });
    navigateTo("voice");
  }

  function handleDiscussProfile(profile: CitizenProfile & { district?: string }) {
    setCitizenProfile(profile);
    const districtLabel = profile.district ? `, ${profile.district} district` : "";
    const prompt =
      language === "kn-IN" || language === "auto"
        ? `ನನ್ನ ವಿವರ: ${profile.role}, ವಯಸ್ಸು ${profile.ageGroup}, ${profile.rationCard.toUpperCase()} ಕಾರ್ಡ್, ${profile.area}${districtLabel}. ಕರ್ನಾಟಕದಲ್ಲಿ ನನಗೆ ಯಾವ ಯೋಜನೆಗಳು ಹೆಚ್ಚು ಉಪಯುಕ್ತ?`
        : `My profile is ${profile.role}, age ${profile.ageGroup}, ${profile.rationCard.toUpperCase()} ration card, ${profile.gender}, ${profile.area} area${districtLabel} in Karnataka. Which schemes should I prioritize first?`;

    setQueuedPrompt({ text: prompt, nonce: Date.now() });
    navigateTo("voice");
  }

  return (
    <div id="top" className="min-h-screen bg-canvas text-ink flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{" "}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{" "}
            for instructions to update your account.
          </span>
        </div>
      )}

      <TopBar currentPage={currentPage} language={language} onNavigate={navigateTo} />
      <LanguageMenuBar language={language} onLanguageChange={setLanguage} />

      <main className="flex-1">
        {currentPage === "home" && (
          <HomePage
            language={language}
            onNavigate={navigateTo}
            onQuickAsk={handleQuickAsk}
          />
        )}
        {currentPage === "schemes" && (
          <SchemesPage
            language={language}
            checkedDocs={checkedDocs}
            onToggleDoc={handleToggleDoc}
            onAskAboutScheme={handleAskAboutScheme}
            onNavigate={navigateTo}
          />
        )}
        {currentPage === "eligibility" && (
          <EligibilityPage
            language={language}
            onDiscussProfile={handleDiscussProfile}
            onNavigate={navigateTo}
          />
        )}
        {currentPage === "centers" && <CentersMapPage onNavigate={navigateTo} />}
        {currentPage === "voice" && (
          <LiveVoicePage
            language={language}
            onLanguageChange={setLanguage}
            citizenProfile={citizenProfile}
            onClearProfile={() => setCitizenProfile(null)}
            queuedPrompt={queuedPrompt}
            focusMicNonce={focusMicNonce}
            onNavigate={navigateTo}
          />
        )}
        {currentPage === "posters" && <PosterStudioPage onNavigate={navigateTo} />}
        {currentPage === "developers" && <DeveloperKitPage onNavigate={navigateTo} />}
      </main>

      <footer className="border-t border-line bg-surface-muted/60 py-10 mt-10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs text-ink-subtle">
          <div className="md:col-span-5">
            <p className="font-editorial text-base font-semibold text-ink">{t("Namma Yojana")}</p>
            <p className="mt-1.5 leading-relaxed max-w-sm">
              {t("Independent citizen awareness portal for Karnataka State & Central Government welfare schemes across 11 Indian languages. Always verify final eligibility on official portals before submitting applications.")}
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <p className="font-semibold text-ink uppercase tracking-wider text-[11px]">
              {t("Portal Pages")}
            </p>
            <ul className="space-y-1.5">
              {(
                [
                  ["home", "Home"],
                  ["schemes", "Schemes Directory"],
                  ["eligibility", "Eligibility Check"],
                  ["centers", "Service Centers Map"],
                  ["voice", "Live Voice & Translator"],
                  ["posters", "Poster Studio"],
                  ["developers", "Developer Kit"],
                ] as Array<[PageRoute, string]>
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => navigateTo(id)}
                    className="hover:text-ink underline-offset-2 hover:underline cursor-pointer"
                  >
                    {t(label)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2">
            <p className="font-semibold text-ink uppercase tracking-wider text-[11px]">
              {t("Official Karnataka Portals")}
            </p>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="https://sevasindhugs.karnataka.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink underline underline-offset-2"
                >
                  {t("Seva Sindhu Guarantees Portal")}
                </a>
              </li>
              <li>
                <a
                  href="https://arogya.karnataka.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink underline underline-offset-2"
                >
                  {t("Ayushman Bharat – Arogya Karnataka")}
                </a>
              </li>
              <li>
                <a
                  href="https://pmkisan.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink underline underline-offset-2"
                >
                  {t("PM-Kisan Samman Nidhi")}
                </a>
              </li>
              <li className="font-mono tabular-nums text-ink-muted pt-1">
                {t("Guarantee Helpline")}: 1902
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
