import { useMemo, useState } from "react";
import DOMPurify from "dompurify";
import { ArrowDown, ArrowUp, Download, Eye, EyeOff, RotateCcw } from "lucide-react";
import { KARNATAKA_SCHEMES } from "../data/schemes";
import { useTranslation } from "../context/TranslationContext";
import { PageRoute } from "../types";

interface PosterStudioPageProps {
  onNavigate: (page: PageRoute) => void;
}

interface LayerState {
  id: string;
  label: string;
  visible: boolean;
}

const DEFAULT_LAYERS: LayerState[] = [
  { id: "bg", label: "Background Canvas", visible: true },
  { id: "border", label: "Archival Border Frame", visible: true },
  { id: "emblem", label: "Header Band & Accent Rule", visible: true },
  { id: "title", label: "Scheme Title & Benefit", visible: true },
  { id: "details", label: "Eligibility & Documents", visible: true },
  { id: "footer", label: "Portal & Helpline Strip", visible: true },
];

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function PosterStudioPage({ onNavigate }: PosterStudioPageProps) {
  const { t } = useTranslation();
  const [schemeId, setSchemeId] = useState(KARNATAKA_SCHEMES[0].id);
  const scheme =
    KARNATAKA_SCHEMES.find((s) => s.id === schemeId) ?? KARNATAKA_SCHEMES[0];

  const [heading, setHeading] = useState(scheme.titleKn);
  const [subheading, setSubheading] = useState(scheme.titleEn);
  const [benefitText, setBenefitText] = useState(scheme.benefitAmount);
  const [summaryText, setSummaryText] = useState(scheme.benefitSummaryKn);
  const [portalText, setPortalText] = useState(scheme.portalLabel);
  const [helplineText, setHelplineText] = useState(`Helpline: ${scheme.helpline || "1902"}`);

  const [canvasColor, setCanvasColor] = useState("#F9F7F2");
  const [accentColor, setAccentColor] = useState("#9A2A1D");
  const [inkColor, setInkColor] = useState("#1E1B18");

  const [layers, setLayers] = useState<LayerState[]>(DEFAULT_LAYERS);

  function loadSchemePreset(id: string) {
    const target = KARNATAKA_SCHEMES.find((s) => s.id === id);
    if (!target) return;
    setSchemeId(id);
    setHeading(target.titleKn);
    setSubheading(target.titleEn);
    setBenefitText(target.benefitAmount);
    setSummaryText(target.benefitSummaryKn);
    setPortalText(target.portalLabel);
    setHelplineText(`Helpline: ${target.helpline || "1902"}`);
  }

  function toggleLayer(id: string) {
    setLayers((prev) =>
      prev.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l))
    );
  }

  function moveLayer(index: number, dir: -1 | 1) {
    const targetIdx = index + dir;
    if (targetIdx < 0 || targetIdx >= layers.length) return;
    setLayers((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIdx, 0, moved);
      return next;
    });
  }

  function resetPoster() {
    setCanvasColor("#F9F7F2");
    setAccentColor("#9A2A1D");
    setInkColor("#1E1B18");
    setLayers(DEFAULT_LAYERS);
    loadSchemePreset(schemeId);
  }

  const rawSvg = useMemo(() => {
    const layerMarkup: Record<string, string> = {
      bg: `<g id="layer-bg"><rect x="0" y="0" width="800" height="1000" fill="${escapeXml(canvasColor)}" /></g>`,
      border: `<g id="layer-border"><rect x="28" y="28" width="744" height="944" rx="14" fill="none" stroke="${escapeXml(accentColor)}" stroke-width="3" opacity="0.55" /><rect x="40" y="40" width="720" height="920" rx="10" fill="none" stroke="${escapeXml(inkColor)}" stroke-width="1" opacity="0.2" /></g>`,
      emblem: `<g id="layer-emblem"><rect x="40" y="40" width="720" height="140" rx="8" fill="${escapeXml(accentColor)}" /><text x="400" y="96" text-anchor="middle" fill="#FFFFFF" font-size="20" font-family="DM Sans, sans-serif" letter-spacing="3" font-weight="600">NAMMA YOJANA · KARNATAKA</text><text x="400" y="138" text-anchor="middle" fill="#F9F7F2" font-size="24" font-family="Noto Sans Kannada, sans-serif" font-weight="600">ನಾಗರಿಕ ಜಾಗೃತಿ ಮಾಹಿತಿ ಪತ್ರ</text></g>`,
      title: `<g id="layer-title"><text x="400" y="275" text-anchor="middle" fill="${escapeXml(inkColor)}" font-size="48" font-family="Noto Serif Kannada, Fraunces, serif" font-weight="700">${escapeXml(heading)}</text><text x="400" y="328" text-anchor="middle" fill="${escapeXml(inkColor)}" opacity="0.72" font-size="24" font-family="DM Sans, sans-serif" font-weight="500">${escapeXml(subheading)}</text><rect x="210" y="365" width="380" height="86" rx="10" fill="${escapeXml(accentColor)}" opacity="0.1" /><rect x="210" y="365" width="380" height="86" rx="10" fill="none" stroke="${escapeXml(accentColor)}" stroke-width="1.5" /><text x="400" y="420" text-anchor="middle" fill="${escapeXml(accentColor)}" font-size="38" font-family="IBM Plex Mono, monospace" font-weight="600">${escapeXml(benefitText)}</text></g>`,
      details: `<g id="layer-details"><text x="400" y="515" text-anchor="middle" fill="${escapeXml(inkColor)}" font-size="22" font-family="Noto Sans Kannada, DM Sans, sans-serif">${escapeXml(summaryText.slice(0, 62))}</text><line x1="120" y1="560" x2="680" y2="560" stroke="${escapeXml(inkColor)}" opacity="0.18" stroke-width="1" /><text x="120" y="615" fill="${escapeXml(accentColor)}" font-size="18" font-family="DM Sans, sans-serif" font-weight="700">DOCUMENTS TO CARRY (ಅಗತ್ಯ ದಾಖಲೆಗಳು)</text>${scheme.documentsKn
        .slice(0, 4)
        .map(
          (doc, i) =>
            `<text x="120" y="${662 + i * 44}" fill="${escapeXml(inkColor)}" font-size="19" font-family="Noto Sans Kannada, DM Sans, sans-serif">${i + 1}. ${escapeXml(doc.slice(0, 52))}</text>`
        )
        .join("")}</g>`,
      footer: `<g id="layer-footer"><rect x="40" y="845" width="720" height="115" rx="8" fill="${escapeXml(inkColor)}" /><text x="80" y="896" fill="#F9F7F2" font-size="18" font-family="DM Sans, sans-serif">Official Portal: ${escapeXml(portalText)}</text><text x="80" y="930" fill="#F9F7F2" opacity="0.8" font-size="16" font-family="IBM Plex Mono, monospace">${escapeXml(helplineText)} · Gram One / Karnataka One / Seva Sindhu</text></g>`,
    };

    const rendered = layers
      .filter((l) => l.visible)
      .map((l) => layerMarkup[l.id] || "")
      .join("\n");

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">${rendered}</svg>`;
  }, [accentColor, benefitText, canvasColor, heading, helplineText, inkColor, layers, portalText, scheme.documentsKn, subheading, summaryText]);

  const sanitizedSvg = useMemo(
    () => DOMPurify.sanitize(rawSvg, { USE_PROFILES: { svg: true } }),
    [rawSvg]
  );

  function handleExportSvg() {
    const blob = new Blob([sanitizedSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${scheme.id}-poster.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-ink-subtle mb-5 flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("home")}
            className="hover:text-ink underline underline-offset-2 cursor-pointer"
          >
            {t("Home")}
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{t("Poster Studio")}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-line mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
              {t("Editable Layered SVG Studio")}
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-ink tracking-tight">
              {t("Scheme Awareness Poster Studio")}
            </h1>
            <p className="text-sm sm:text-base text-ink-muted mt-3 leading-relaxed">
              {t("Toggle and reorder SVG layers, edit Kannada/English text copy live, restyle colors, and export crisp SVG posters for Gram One centers and village notice boards.")}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={resetPoster}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-line-strong bg-surface hover:bg-surface-muted rounded-md cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t("Reset")}</span>
            </button>
            <button
              type="button"
              onClick={handleExportSvg}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-accent hover:bg-accent-hover rounded-md cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t("Export SVG")}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface border border-line rounded-xl p-5 space-y-4">
              <div>
                <label
                  htmlFor="poster-scheme"
                  className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-1.5"
                >
                  {t("Load Scheme Template")}
                </label>
                <select
                  id="poster-scheme"
                  value={schemeId}
                  onChange={(e) => loadSchemePreset(e.target.value)}
                  className="w-full bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink cursor-pointer"
                >
                  {KARNATAKA_SCHEMES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {t(s.titleEn)} — {s.titleKn}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3">
                <label className="block text-xs text-ink-subtle">
                  {t("Main Heading")}
                  <input
                    type="text"
                    value={heading}
                    onChange={(e) => setHeading(e.target.value)}
                    className="mt-1 w-full bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink"
                  />
                </label>
                <label className="block text-xs text-ink-subtle">
                  {t("English Subtitle")}
                  <input
                    type="text"
                    value={subheading}
                    onChange={(e) => setSubheading(e.target.value)}
                    className="mt-1 w-full bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink"
                  />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block text-xs text-ink-subtle">
                    {t("Benefit Amount")}
                    <input
                      type="text"
                      value={benefitText}
                      onChange={(e) => setBenefitText(e.target.value)}
                      className="mt-1 w-full bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink font-mono"
                    />
                  </label>
                  <label className="block text-xs text-ink-subtle">
                    {t("Helpline")}
                    <input
                      type="text"
                      value={helplineText}
                      onChange={(e) => setHelplineText(e.target.value)}
                      className="mt-1 w-full bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink"
                    />
                  </label>
                </div>
                <label className="block text-xs text-ink-subtle">
                  {t("Summary Line")}
                  <input
                    type="text"
                    value={summaryText}
                    onChange={(e) => setSummaryText(e.target.value)}
                    className="mt-1 w-full bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink"
                  />
                </label>
                <label className="block text-xs text-ink-subtle">
                  {t("Official Portal")}
                  <input
                    type="text"
                    value={portalText}
                    onChange={(e) => setPortalText(e.target.value)}
                    className="mt-1 w-full bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink"
                  />
                </label>
              </div>

              <div className="pt-3 border-t border-line grid grid-cols-3 gap-3 text-xs text-ink-subtle">
                <label className="flex flex-col gap-1">
                  {t("Canvas")}
                  <input
                    type="color"
                    value={canvasColor}
                    onChange={(e) => setCanvasColor(e.target.value)}
                    className="w-full h-9 rounded border border-line-strong cursor-pointer"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  {t("Accent")}
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full h-9 rounded border border-line-strong cursor-pointer"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  {t("Text Ink")}
                  <input
                    type="color"
                    value={inkColor}
                    onChange={(e) => setInkColor(e.target.value)}
                    className="w-full h-9 rounded border border-line-strong cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div className="bg-surface border border-line rounded-xl p-5">
              <h2 className="text-xs font-medium uppercase tracking-wider text-ink-subtle mb-3">
                {t("SVG Layers Stack Order")}
              </h2>
              <div className="space-y-2">
                {layers.map((layer, idx) => (
                  <div
                    key={layer.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 bg-canvas border border-line rounded-md text-sm"
                  >
                    <span className={layer.visible ? "text-ink" : "text-ink-subtle line-through"}>
                      {t(layer.label)}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Move ${layer.label} up`}
                        onClick={() => moveLayer(idx, -1)}
                        disabled={idx === 0}
                        className="p-1 text-ink-muted hover:text-ink disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${layer.label} down`}
                        onClick={() => moveLayer(idx, 1)}
                        disabled={idx === layers.length - 1}
                        className="p-1 text-ink-muted hover:text-ink disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        aria-label={`${layer.visible ? "Hide" : "Show"} ${layer.label}`}
                        onClick={() => toggleLayer(layer.id)}
                        className="p-1 text-ink-muted hover:text-accent cursor-pointer"
                      >
                        {layer.visible ? (
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-ink-subtle mt-4 pt-3 border-t border-line">
                {t("AI-generated custom layered illustrations require enabling a paid API key in Settings > Secrets. The interactive vector poster studio above works free in your browser.")}
              </p>
            </div>
          </div>

          {/* Live Sanitized SVG Canvas */}
          <div className="lg:col-span-7 bg-surface-muted border border-line rounded-xl p-6 flex items-center justify-center">
            <div
              className="w-full max-w-[460px] shadow-md rounded-lg overflow-hidden bg-surface"
              dangerouslySetInnerHTML={{ __html: sanitizedSvg }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
