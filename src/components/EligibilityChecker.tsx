import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { KARNATAKA_SCHEMES } from "../data/schemes";
import { CitizenProfile, LanguageCode } from "../types";

interface EligibilityCheckerProps {
  language: LanguageCode;
  onDiscussProfile: (profile: CitizenProfile) => void;
}

const ROLE_OPTIONS = [
  { value: "farmer", label: "Farmer (ರೈತ)" },
  { value: "homemaker", label: "Homemaker (ಗೃಹಿಣಿ)" },
  { value: "student", label: "Student / Graduate (ವಿದ್ಯಾರ್ಥಿ)" },
  { value: "worker", label: "Daily Wage / Artisan (ಕಾರ್ಮಿಕ)" },
  { value: "business", label: "Small Shop / Business (ಸಣ್ಣ ಉದ್ಯಮಿ)" },
  { value: "senior", label: "Senior Citizen (ಹಿರಿಯ ನಾಗರಿಕ)" },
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

export function EligibilityChecker({
  language,
  onDiscussProfile,
}: EligibilityCheckerProps) {
  const [role, setRole] = useState("farmer");
  const [ageGroup, setAgeGroup] = useState("36-59");
  const [rationCard, setRationCard] = useState("bpl");
  const [gender, setGender] = useState("female");
  const [area, setArea] = useState("rural");

  const preferKannada = language === "kn-IN" || language === "auto";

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

  return (
    <section id="eligibility" className="scroll-mt-20 py-14 sm:py-20 border-b border-line bg-surface-muted/50">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Form */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
              Quick Check · 30 Seconds
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
              {preferKannada ? "ನಿಮಗೆ ಯಾವ ಯೋಜನೆ ಸಿಗಬಹುದು?" : "Which schemes may fit you?"}
            </h2>
            <p className="text-sm sm:text-base text-ink-muted mt-2 leading-relaxed">
              Select a few basic details to see likely Karnataka and Central matches right away.
              Nothing is sent to any external server until you ask the voice guide.
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                  Primary Role
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {ROLE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setRole(opt.value)}
                      className={`px-3 py-2.5 text-left text-sm rounded-md border transition-colors cursor-pointer ${
                        role === opt.value
                          ? "bg-ink text-white border-ink"
                          : "bg-surface text-ink border-line-strong hover:border-ink-subtle"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                    Gender
                  </label>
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
                            : "bg-surface text-ink border-line-strong hover:border-ink-subtle"
                        }`}
                      >
                        {g.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                    Area
                  </label>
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
                            : "bg-surface text-ink border-line-strong hover:border-ink-subtle"
                        }`}
                      >
                        {a.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                  Age Group
                </label>
                <div className="flex gap-2">
                  {AGE_OPTIONS.map((a) => (
                    <button
                      key={a.value}
                      type="button"
                      onClick={() => setAgeGroup(a.value)}
                      className={`flex-1 px-3 py-2 text-sm rounded-md border transition-colors tabular-nums cursor-pointer ${
                        ageGroup === a.value
                          ? "bg-ink text-white border-ink"
                          : "bg-surface text-ink border-line-strong hover:border-ink-subtle"
                      }`}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-ink-subtle mb-2">
                  Ration Card Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {CARD_OPTIONS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setRationCard(c.value)}
                      className={`px-3 py-2 text-sm rounded-md border transition-colors cursor-pointer ${
                        rationCard === c.value
                          ? "bg-ink text-white border-ink"
                          : "bg-surface text-ink border-line-strong hover:border-ink-subtle"
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Matches */}
          <div className="lg:col-span-7 bg-surface border border-line rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 border-b border-line">
              <div>
                <h3 className="text-xl font-semibold text-ink">
                  Likely Matching Schemes
                </h3>
                <p className="text-sm text-ink-muted mt-0.5 tabular-nums">
                  {matchedSchemes.length}{" "}
                  {matchedSchemes.length === 1 ? "scheme matches" : "schemes match"} your selection
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onDiscussProfile({ role, ageGroup, rationCard, gender, area })
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Ask Voice Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {matchedSchemes.length === 0 ? (
              <p className="py-10 text-sm text-ink-muted">
                No exact automatic matches for that combination. Tap &ldquo;Ask Voice Guide&rdquo;
                above to check special state programs or exemptions.
              </p>
            ) : (
              <div className="divide-y divide-line">
                {matchedSchemes.map((s) => (
                  <div
                    key={s.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-ink-subtle mb-0.5">
                        {s.level} · {s.category}
                      </p>
                      <h4 className="text-base font-semibold text-ink">
                        {preferKannada ? `${s.titleKn} (${s.titleEn})` : s.titleEn}
                      </h4>
                      <p className="text-sm text-ink-muted mt-0.5">
                        {preferKannada ? s.benefitSummaryKn : s.benefitSummaryEn}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-medium text-accent tabular-nums whitespace-nowrap shrink-0">
                      {s.benefitAmount}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <p className="mt-5 pt-4 border-t border-line text-xs text-ink-subtle">
              Note: Final approval depends on income/tax rules, FRUITS ID, and eKYC verification at
              Gram One, Karnataka One, or official state portals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
