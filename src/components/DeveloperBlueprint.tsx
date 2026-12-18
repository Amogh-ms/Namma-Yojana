import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import {
  ENV_TEMPLATE,
  PYTHON_BLUEPRINT_CODE,
  PYTHON_TRANSLATE_SNIPPET,
} from "../data/schemes";
import { useTranslation } from "../context/TranslationContext";

const LANGUAGE_CODES = [
  { language: "Kannada (Primary)", code: "kn-IN", note: "Recommended for Karnataka" },
  { language: "Auto-detect (STT only)", code: "auto", note: "Best for Gram One multi-language desks" },
  { language: "English (India)", code: "en-IN", note: "Urban & operator summaries" },
  { language: "Hindi", code: "hi-IN", note: "National reach" },
  { language: "Bengali", code: "bn-IN", note: "West Bengal & pan-India" },
  { language: "Tamil", code: "ta-IN", note: "Border districts & TN" },
  { language: "Telugu", code: "te-IN", note: "Kalyana Karnataka & AP/TS" },
  { language: "Gujarati", code: "gu-IN", note: "Gujarat & western India" },
  { language: "Malayalam", code: "ml-IN", note: "Coastal & Kodagu border" },
  { language: "Marathi", code: "mr-IN", note: "Belagavi & Uttara Karnataka" },
  { language: "Punjabi", code: "pa-IN", note: "Punjab & northern India" },
  { language: "Odia", code: "or-IN / od-IN", note: "STT: or-IN · TTS: od-IN" },
];

export function DeveloperBlueprint() {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<"agent" | "translate" | "env">("agent");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const codeMap = {
    agent: {
      filename: "karnataka_scheme_agent.py",
      content: PYTHON_BLUEPRINT_CODE,
    },
    translate: {
      filename: "translate_mode_snippet.py",
      content: PYTHON_TRANSLATE_SNIPPET,
    },
    env: {
      filename: ".env.example",
      content: ENV_TEMPLATE,
    },
  };

  const current = codeMap[activeTab];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(current.content);
      setCopiedKey(activeTab);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  function handleDownload() {
    const blob = new Blob([current.content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = current.filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <section id="developer-kit" className="scroll-mt-20 py-14 sm:py-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
              {t("Telephony & Production Worker")}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
              {t("LiveKit + Sarvam AI Kannada Blueprint")}
            </h2>
            <p className="text-base text-ink-muted mt-3 leading-relaxed">
              {t("The live voice assistant above works right in your browser. If you are deploying a separate Python telephony or LiveKit worker using Sarvam AI, copy the Kannada-configured starter files here.")}
            </p>

            <div className="mt-8 border-t border-line-strong">
              <div className="py-3 border-b border-line flex items-baseline justify-between text-xs uppercase tracking-wider text-ink-subtle font-medium">
                <span>{t("Language")}</span>
                <span>{t("Code")}</span>
              </div>
              {LANGUAGE_CODES.map((row) => (
                <div
                  key={row.code}
                  className="py-2.5 border-b border-line flex items-baseline justify-between gap-4 text-sm"
                >
                  <div>
                    <span className={row.code === "kn-IN" ? "font-semibold text-accent" : "text-ink"}>
                      {t(row.language)}
                    </span>
                    <span className="block text-xs text-ink-subtle">{t(row.note)}</span>
                  </div>
                  <code className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                    {row.code}
                  </code>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-ink text-[#f4efe6] rounded-xl overflow-hidden border border-ink">
            <div className="px-4 sm:px-5 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1">
                {[
                  { id: "agent", label: "Kannada Agent" },
                  { id: "translate", label: "Translate Mode" },
                  { id: "env", label: "Env Template" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id as "agent" | "translate" | "env")}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-white/15 text-white"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {t(tab.label)}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white/85 hover:text-white bg-white/10 hover:bg-white/15 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copiedKey === activeTab ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedKey === activeTab ? t("Copied") : t("Copy")}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-white/85 hover:text-white bg-white/10 hover:bg-white/15 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t("Download")}</span>
                </button>
              </div>
            </div>

            <div className="px-5 py-2 text-[11px] font-mono text-white/50 border-b border-white/10">
              {current.filename}
            </div>

            <pre className="p-5 overflow-x-auto text-xs sm:text-[13px] leading-relaxed font-mono text-[#ece6db] max-h-[460px]">
              <code>{current.content}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
