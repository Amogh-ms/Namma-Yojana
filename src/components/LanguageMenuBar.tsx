import { useState } from "react";
import { Globe, ChevronDown, Check, Languages, X, Copy, Volume2, Loader2 } from "lucide-react";
import { LANGUAGE_OPTIONS } from "../data/schemes";
import { getUiText } from "../data/translations";
import { useTranslation } from "../context/TranslationContext";
import { LanguageCode } from "../types";

interface LanguageMenuBarProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
}

const QUICK_LANGS: LanguageCode[] = ["kn-IN", "en-IN", "hi-IN", "ta-IN", "te-IN"];

export function LanguageMenuBar({ language, onLanguageChange }: LanguageMenuBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const [sourceText, setSourceText] = useState(
    "Gruha Lakshmi gives ₹2,000 per month to the woman head of the household. Apply at Gram One, Karnataka One, or sevasindhugs.karnataka.gov.in. Helpline: 1902."
  );
  const [targetLang, setTargetLang] = useState<LanguageCode>(
    language === "auto" ? "kn-IN" : language
  );
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const t = getUiText(language);
  const { t: tx, isTranslating: isPageTranslating } = useTranslation();
  const currentLang =
    LANGUAGE_OPTIONS.find((l) => l.code === language) ?? LANGUAGE_OPTIONS[0];

  async function handleTranslate() {
    if (!sourceText.trim() || isTranslating) return;
    setIsTranslating(true);
    setErrorMsg(null);
    setTranslatedText("");
    try {
      const response = await fetch("/api/translate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: sourceText.trim(),
          targetLanguage: targetLang === "auto" ? "kn-IN" : targetLang,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.translated) {
        throw new Error(data.error || "Translation failed.");
      }
      setTranslatedText(data.translated);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not translate right now.");
    } finally {
      setIsTranslating(false);
    }
  }

  async function handleSpeakTranslation() {
    if (!translatedText.trim() || isSpeaking) return;
    setIsSpeaking(true);
    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: translatedText,
          language: targetLang === "auto" ? "kn-IN" : targetLang,
          voice: "Kore",
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.audioBase64) {
        throw new Error(data.error || "Speech failed.");
      }
      const audio = new Audio(`data:audio/wav;base64,${data.audioBase64}`);
      audio.onended = () => setIsSpeaking(false);
      audio.onerror = () => setIsSpeaking(false);
      await audio.play();
    } catch {
      setIsSpeaking(false);
      setErrorMsg("Unable to play translated audio right now.");
    }
  }

  async function handleCopy() {
    if (!translatedText.trim()) return;
    try {
      await navigator.clipboard.writeText(translatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <>
      {/* Official Accessibility & All-Language Translation Utility Ribbon */}
      <div className="bg-ink text-[#f4efe6] text-xs relative z-30 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="font-medium text-white/95">{t.bar.portalLabel}</span>
            <span aria-hidden="true" className="hidden sm:inline text-white/30">
              ·
            </span>
            <span className="hidden sm:inline font-mono tabular-nums text-white/75">
              {t.bar.helpline}
            </span>
            {isPageTranslating && (
              <span className="inline-flex items-center gap-1.5 text-[11px] text-amber-200 font-medium">
                <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                <span>{tx("Translating page...")}</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {/* Quick top regional language switch */}
            <div className="hidden lg:flex items-center gap-1 pr-2 border-r border-white/15">
              {QUICK_LANGS.map((code) => {
                const opt = LANGUAGE_OPTIONS.find((l) => l.code === code);
                if (!opt) return null;
                const active = language === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    className={`px-2 py-0.5 rounded transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? "bg-accent text-white font-semibold"
                        : "text-white/75 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                );
              })}
            </div>

            {/* Full 11-language + Auto dropdown menu */}
            <div className="relative">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/15 text-white font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {currentLang.nativeLabel} ({currentLang.englishLabel})
                </span>
                <ChevronDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </button>

              {menuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    aria-hidden="true"
                    onClick={() => setMenuOpen(false)}
                  />
                  <div
                    role="menu"
                    aria-label="All Indian languages translation menu"
                    className="absolute right-0 mt-2 w-72 bg-surface text-ink border border-line rounded-xl shadow-xl z-50 p-2 grid grid-cols-1 gap-0.5 max-h-[70vh] overflow-y-auto"
                  >
                    <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-subtle border-b border-line mb-1">
                      {t.bar.languageLabel} (11 + Auto)
                    </p>
                    {LANGUAGE_OPTIONS.map((opt) => {
                      const active = opt.code === language;
                      return (
                        <button
                          key={opt.code}
                          role="menuitemradio"
                          aria-checked={active}
                          type="button"
                          onClick={() => {
                            onLanguageChange(opt.code);
                            setTargetLang(opt.code === "auto" ? "kn-IN" : opt.code);
                            setMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md text-left text-sm transition-colors cursor-pointer ${
                            active
                              ? "bg-accent-soft text-accent font-semibold"
                              : "hover:bg-surface-muted text-ink"
                          }`}
                        >
                          <span>
                            <span className="font-medium">{opt.nativeLabel}</span>
                            <span className="text-xs text-ink-subtle ml-2">
                              {opt.englishLabel}
                            </span>
                          </span>
                          {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Instant Text Translator Modal Trigger */}
            <button
              type="button"
              onClick={() => {
                setTargetLang(language === "auto" ? "kn-IN" : language);
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-accent hover:bg-accent-hover text-white font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <Languages className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.bar.translateText}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick All-Language Text Translator Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="translator-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-[2px]"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-surface border border-line rounded-xl max-w-2xl w-full p-6 sm:p-7 shadow-xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-line">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-accent">
                  {tx("All-Language Scheme Translator")}
                </p>
                <h2
                  id="translator-modal-title"
                  className="text-2xl font-semibold text-ink mt-0.5"
                >
                  {tx("Translate Any Notice or Message")}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close translator"
                onClick={() => setModalOpen(false)}
                className="p-2 text-ink-muted hover:text-ink rounded-md hover:bg-surface-muted cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3">
              <label className="block text-xs font-medium uppercase tracking-wider text-ink-subtle">
                {tx("Enter Text (Any Language)")}
                <textarea
                  rows={4}
                  value={sourceText}
                  onChange={(e) => setSourceText(e.target.value)}
                  placeholder={tx("Paste any government scheme notice, eligibility rule, or SMS...")}
                  className="mt-1.5 w-full bg-canvas border border-line-strong rounded-lg p-3 text-sm text-ink focus:outline-none focus:border-accent"
                />
              </label>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <select
                  aria-label="Target language"
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value as LanguageCode)}
                  className="flex-1 bg-canvas border border-line-strong rounded-md px-3 py-2.5 text-sm text-ink cursor-pointer"
                >
                  {LANGUAGE_OPTIONS.filter((l) => l.code !== "auto").map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {tx("Translate to")}: {opt.nativeLabel} — {opt.englishLabel}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  disabled={!sourceText.trim() || isTranslating}
                  onClick={() => void handleTranslate()}
                  className="px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                >
                  {isTranslating ? tx("Translating...") : tx("Translate Now")}
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-sm text-accent bg-accent-soft px-3.5 py-2 rounded-md">
                {tx(errorMsg)}
              </p>
            )}

            {translatedText && (
              <div className="bg-canvas border border-line rounded-lg p-4 space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-ink-subtle">
                  <span className="font-medium uppercase tracking-wider">{tx("Translated Output")}</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => void handleSpeakTranslation()}
                      disabled={isSpeaking}
                      className="inline-flex items-center gap-1 text-accent hover:text-accent-hover font-medium cursor-pointer"
                    >
                      {isSpeaking ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{isSpeaking ? tx("Speaking...") : tx("Listen")}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleCopy()}
                      className="inline-flex items-center gap-1 text-ink-muted hover:text-ink font-medium cursor-pointer"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copied ? tx("Copied") : tx("Copy")}</span>
                    </button>
                  </div>
                </div>
                <p className="text-[15px] text-ink leading-relaxed whitespace-pre-wrap">
                  {translatedText}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
