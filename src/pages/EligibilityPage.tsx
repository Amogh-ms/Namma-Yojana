import { useMemo, useState } from "react";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { KARNATAKA_SCHEMES } from "../data/schemes";
import { useTranslation } from "../context/TranslationContext";
import { CitizenProfile, LanguageCode, PageRoute } from "../types";

interface EligibilityPageProps {
  language: LanguageCode;
  onDiscussProfile: (profile: CitizenProfile & { district: string }) => void;
  onNavigate: (page: PageRoute) => void;
}

const ROLE_OPTIONS = [
  { value: "farmer", label: "Farmer" },
  { value: "homemaker", label: "Homemaker" },
  { value: "student", label: "Student / Graduate" },
  { value: "worker", label: "Daily Wage / Artisan" },
  { value: "business", label: "Small Shop / Business" },
  { value: "senior", label: "Senior Citizen" },
];

const AGE_OPTIONS = [
  { value: "18-35", label: "18 – 35" },
  { value: "36-59", label: "36 – 59" },
  { value: "60+", label: "60+" },
];

const CARD_OPTIONS = [
  { value: "bpl", label: "BPL Card" },
  { value: "aay", label: "Antyodaya (AAY)" },
  { value: "apl", label: "APL Card" },
  { value: "none", label: "No Card Yet" },
];

const DISTRICTS = [
  "Bengaluru Urban",
  "Mysuru",
  "Mandya",
  "Hubballi-Dharwad",
  "Belagavi",
  "Mangaluru (Dakshina Kannada)",
  "Udupi",
  "Kalaburagi",
  "Shivamogga",
  "Tumakuru",
  "Hassan",
  "Raichur",
  "Ballari",
  "Vijayapura",
  "Davanagere",
  "Kodagu",
];

export function EligibilityPage({
  language,
  onDiscussProfile,
  onNavigate,
}: EligibilityPageProps) {
  const [role, setRole] = useState("farmer");
  const [ageGroup, setAgeGroup] = useState("36-59");
  const [rationCard, setRationCard] = useState("bpl");
  const [gender, setGender] = useState("female");
  const [area, setArea] = useState("rural");
  const [district, setDistrict] = useState("Mysuru");

  const { t, effectiveLang } = useTranslation();
  const preferKannada = effectiveLang === "kn-IN";

  const matchedSchemes = useMemo(() => {
    return KARNATAKA_SCHEMES.filter((scheme) => {
      const t = scheme.tags;
      const roleMatch = t.roles.includes(role);
      const cardMatch = t.rationCards.includes(rationCard);
      const genderMatch = t.gender === "any" || t.gender === gender;
      const ageMatch = t.ageGroups.includes(ageGroup);
      const areaMatch = t.areas.includes("any") || t.areas.includes(area as "rural" | "urban");
      return roleMatch && cardMatch && genderMatch && ageMatch && areaMatch;
    });
  }, [role, ageGroup, rationCard, gender, area]);

  function handleDownloadReport() {
    const lines = matchedSchemes.map(
      (s, idx) =>
        `${idx + 1}. ${s.titleEn} (${s.titleKn}) — ${s.benefitAmount}\n   Level: ${s.level} | Portal: ${s.portalUrl}\n   Docs: ${s.documentsEn.join(", ")}\n`
    );
    const report = [
      "NAMMA YOJANA — KARNATAKA ELIGIBILITY SUMMARY",
      `District: ${district} | Area: ${area} | Role: ${role} | Age: ${ageGroup} | Card: ${rationCard.toUpperCase()} | Gender: ${gender}`,
      `Matched Schemes: ${matchedSchemes.length}`,
      "Verify officially at https://sevasindhugs.karnataka.gov.in or Helpline 1902.",
      "",
      ...lines,
    ].join("\n");

    const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `namma-yojana-eligibility-${district.toLowerCase().replace(/[^a-z]+/g, "-")}.txt`;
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
          <span className="text-ink">{t("Eligibility Assessment")}</span>
        </nav>

        <div className="pb-8 border-b border-line mb-10 max-w-3xl">
          <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
            {t("Citizen Assessment")}
          </p>
          <h1 className="text-3xl sm:text-5xl font-semibold text-ink tracking-tight">
            {preferKannada ? "ನಿಮಗೆ ಯಾವ ಯೋಜನೆಗಳು ಅರ್ಹವಾಗಿವೆ?" : t("Check Your Scheme Eligibility")}
          </h1>
          <p className="text-base text-ink-muted mt-3 leading-relaxed">
            {t("Select your Karnataka district and household details to instantly see likely state and central welfare matches, then download your summary or discuss it with the voice guide.")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-5 bg-surface border border-line rounded-xl p-6 sm:p-7 space-y-5">
            <div>
              <label
                htmlFor="elig-district"
                className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2"
              >
                {t("Karnataka District")}
              </label>
              <select
                id="elig-district"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full bg-canvas border border-line-strong rounded-md px-3 py-2.5 text-sm text-ink cursor-pointer focus:outline-none focus:border-accent"
              >
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {t(d)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                {t("Primary Role")}
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {ROLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setRole(opt.value)}
                    className={`px-3 py-2.5 text-left text-sm rounded-md border transition-colors cursor-pointer ${
                      role === opt.value
                        ? "bg-ink text-white border-ink"
                        : "bg-canvas text-ink border-line-strong hover:border-ink-subtle"
                    }`}
                  >
                    {t(opt.label)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                  {t("Gender")}
                </span>
                <div className="flex gap-1.5">
                  {[
                    { value: "female", label: "Female" },
                    { value: "male", label: "Male" },
                  ].map((g) => (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => setGender(g.value)}
                      className={`flex-1 px-3 py-2 text-sm rounded-md border transition-colors cursor-pointer ${
                        gender === g.value
                          ? "bg-ink text-white border-ink"
                          : "bg-canvas text-ink border-line-strong hover:border-ink-subtle"
                      }`}
                    >
                      {t(g.label)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                  {t("Area")}
                </span>
                <div className="flex gap-1.5">
                  {[
                    { value: "rural", label: "Rural" },
                    { value: "urban", label: "Urban" },
                  ].map((a) => (
                    <button
                      key={a.value}
                      type="button"
                      onClick={() => setArea(a.value)}
                      className={`flex-1 px-3 py-2 text-sm rounded-md border transition-colors cursor-pointer ${
                        area === a.value
                          ? "bg-ink text-white border-ink"
                          : "bg-canvas text-ink border-line-strong hover:border-ink-subtle"
                      }`}
                    >
                      {t(a.label)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                {t("Age Group")}
              </span>
              <div className="flex gap-2">
                {AGE_OPTIONS.map((a) => (
                  <button
                    key={a.value}
                    type="button"
                    onClick={() => setAgeGroup(a.value)}
                    className={`flex-1 px-3 py-2 text-sm rounded-md border transition-colors tabular-nums cursor-pointer ${
                      ageGroup === a.value
                        ? "bg-ink text-white border-ink"
                        : "bg-canvas text-ink border-line-strong hover:border-ink-subtle"
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                {t("Ration Card Type")}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {CARD_OPTIONS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setRationCard(c.value)}
                    className={`px-3 py-2 text-sm rounded-md border transition-colors cursor-pointer ${
                      rationCard === c.value
                        ? "bg-ink text-white border-ink"
                        : "bg-canvas text-ink border-line-strong hover:border-ink-subtle"
                    }`}
                  >
                    {t(c.label)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Matches Panel */}
          <div className="lg:col-span-7 bg-surface border border-line rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-line">
              <div>
                <h2 className="text-xl font-semibold text-ink">
                  {t("Likely Matches in")} {t(district)}
                </h2>
                <p className="text-sm text-ink-muted mt-0.5 tabular-nums">
                  {matchedSchemes.length} {t("schemes match your selection")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-ink border border-line-strong hover:bg-surface-muted rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t("Download Summary")}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onDiscussProfile({ role, ageGroup, rationCard, gender, area, district })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{t("Discuss with Voice Guide")}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {matchedSchemes.length === 0 ? (
              <p className="py-10 text-sm text-ink-muted">
                {t("No automatic matches for that exact combination. Use Discuss with Voice Guide to explore exemptions or additional district programs.")}
              </p>
            ) : (
              <div className="divide-y divide-line">
                {matchedSchemes.map((s) => (
                  <div
                    key={s.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-ink-subtle mb-0.5">
                        {t(s.level)} · {t(s.category)} · {s.documentsEn.length} {t("documents")}
                      </p>
                      <h3 className="text-base font-semibold text-ink">
                        {preferKannada ? `${s.titleKn} (${s.titleEn})` : t(s.titleEn)}
                      </h3>
                      <p className="text-sm text-ink-muted mt-0.5">
                        {preferKannada ? s.benefitSummaryKn : t(s.benefitSummaryEn)}
                      </p>
                      <p className="text-xs text-ink-subtle mt-1">
                        {t("Apply")}: {s.portalLabel}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-medium text-accent tabular-nums whitespace-nowrap shrink-0">
                      {t(s.benefitAmount)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-ink-subtle">
              <span>
                {t("Final eligibility is verified at Gram One, Karnataka One, or official portals.")}
              </span>
              <button
                type="button"
                onClick={() => onNavigate("centers")}
                className="inline-flex items-center gap-1.5 text-accent hover:text-accent-hover font-medium whitespace-nowrap cursor-pointer"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t("Find nearby application center")} →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
