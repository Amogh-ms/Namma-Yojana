import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { KARNATAKA_SCHEMES } from "../data/schemes";
import { getUiText } from "../data/translations";
import { useTranslation } from "../context/TranslationContext";
import { DailyUpdatesSection } from "../components/DailyUpdatesSection";
import { LanguageCode, PageRoute } from "../types";

const HERO_IMAGE = "/src/assets/images/karnataka_vidhana_hero_1797612636296.jpg";
const FARMER_IMAGE = "/src/assets/images/karnataka_farmer_field_1797612635946.jpg";
const WOMEN_IMAGE = "/src/assets/images/karnataka_women_community_1797612637382.jpg";
const KIOSK_IMAGE = "/src/assets/images/karnataka_service_kiosk_1797612639856.jpg";

interface HomePageProps {
  language: LanguageCode;
  onNavigate: (page: PageRoute) => void;
  onQuickAsk: (prompt: string) => void;
}

const PORTAL_SERVICES: Array<{
  num: string;
  title: string;
  titleKn: string;
  desc: string;
  page: PageRoute;
  cta: string;
}> = [
  {
    num: "01",
    title: "All-Language Voice Chatbot",
    titleKn: "ಬಹುಭಾಷಾ ಧ್ವನಿ ಸಹಾಯಕ",
    desc: "Ask questions in Kannada or any of 11 Indian languages plus Auto-detect with natural spoken answers.",
    page: "voice",
    cta: "Open Voice Hub",
  },
  {
    num: "02",
    title: "Schemes Directory",
    titleKn: "ಯೋಜನೆಗಳ ಕೈಪಿಡಿ",
    desc: "Browse Karnataka State Guarantees and Central schemes with eligibility rules and saved document checklists.",
    page: "schemes",
    cta: "Browse 12 Schemes",
  },
  {
    num: "03",
    title: "Eligibility Assessment",
    titleKn: "ಅರ್ಹತೆ ಪರಿಶೀಲನೆ",
    desc: "Enter your role, district, age group, and ration card type to receive a tailored scheme summary.",
    page: "eligibility",
    cta: "Check Eligibility",
  },
  {
    num: "04",
    title: "Service Centers Map",
    titleKn: "ಸೇವಾ ಕೇಂದ್ರಗಳ ನಕ್ಷೆ",
    desc: "Locate nearby Gram One, Karnataka One, Bangalore One, Nadakacheri, and Government Hospitals on Google Maps.",
    page: "centers",
    cta: "Find Centers",
  },
  {
    num: "05",
    title: "Live Translation & Transcription",
    titleKn: "ನೇರ ಭಾಷಾಂತರ ಮತ್ತು ಲಿಪ್ಯಂತರ",
    desc: "Real-time speech-to-speech translation and live or uploaded audio transcription for helpdesk staff.",
    page: "voice",
    cta: "Open Audio Tools",
  },
  {
    num: "06",
    title: "Editable Poster Studio",
    titleKn: "ಜಾಗೃತಿ ಪೋಸ್ಟರ್ ವಿನ್ಯಾಸ",
    desc: "Customize layered SVG awareness posters in Kannada or English for panchayats and citizen notice boards.",
    page: "posters",
    cta: "Create Poster",
  },
];

export function HomePage({ language, onNavigate, onQuickAsk }: HomePageProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const t = getUiText(language);
  const { t: tx, effectiveLang } = useTranslation();
  const guarantees = KARNATAKA_SCHEMES.filter((s) => s.category === "Guarantees" || s.id === "yuva-nidhi");

  return (
    <div>
      {/* Institutional Hero */}
      <section className="border-b border-line bg-canvas">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div>
                <p className="text-xs font-medium tracking-widest uppercase text-accent mb-3">
                  {t.hero.kicker}
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-[50px] font-semibold leading-[1.1] tracking-tight text-ink">
                  {t.hero.title}
                </h1>
                <p className="text-base sm:text-lg text-ink-muted mt-5 leading-relaxed max-w-xl">
                  {t.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigate("voice")}
                    className="px-6 py-3 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {t.hero.primaryCta}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("schemes")}
                    className="px-5 py-3 border border-line-strong bg-surface hover:bg-surface-muted text-ink text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.hero.secondaryCta}
                  </button>
                </div>
              </div>

              <div className="pt-6 border-t border-line grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs sm:text-sm">
                <div>
                  <p className="font-mono text-lg sm:text-xl font-medium text-ink tabular-nums">
                    1902
                  </p>
                  <p className="text-ink-subtle mt-0.5">{tx("Guarantee Helpline")}</p>
                </div>
                <div>
                  <p className="font-mono text-lg sm:text-xl font-medium text-ink tabular-nums">
                    12
                  </p>
                  <p className="text-ink-subtle mt-0.5">{tx("Scheme Guides")}</p>
                </div>
                <div>
                  <p className="font-mono text-lg sm:text-xl font-medium text-ink tabular-nums">
                    11+
                  </p>
                  <p className="text-ink-subtle mt-0.5">{tx("Indian Languages")}</p>
                </div>
                <div>
                  <p className="font-mono text-lg sm:text-xl font-medium text-ink tabular-nums">
                    31
                  </p>
                  <p className="text-ink-subtle mt-0.5">{tx("Karnataka Districts")}</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="h-full flex flex-col">
                <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden bg-surface-muted border border-line">
                  {!imgErrors.hero ? (
                    <img
                      src={HERO_IMAGE}
                      alt={tx("Vidhana Soudha granite architecture in Bengaluru at golden hour morning light")}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrors((p) => ({ ...p, hero: true }))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center text-ink-muted bg-gradient-to-br from-surface-muted to-accent-soft">
                      <span className="font-editorial text-xl">
                        {tx("Vidhana Soudha · Bengaluru, Karnataka")}
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent pointer-events-none" />
                  <figcaption className="absolute bottom-4 left-5 right-5 text-xs text-white/90">
                    {tx("Vidhana Soudha, Bengaluru · Citizen welfare information in simple language")}
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Live Daily Yojana Updates & Official Government Websites */}
      <DailyUpdatesSection language={language} onAskAboutUpdate={onQuickAsk} />

      {/* Portal Services Directory */}
      <section className="py-14 sm:py-20 border-b border-line bg-surface">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
                {t.services.kicker}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                {t.services.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("developers")}
              className="text-sm text-ink-muted hover:text-accent underline underline-offset-4 cursor-pointer self-start sm:self-auto"
            >
              {tx("LiveKit + Sarvam Python Blueprint")} →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {PORTAL_SERVICES.map((svc) => (
              <article
                key={svc.num}
                onClick={() => onNavigate(svc.page)}
                className="group border-t border-line-strong pt-5 flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <p className="text-xs font-mono text-ink-subtle tabular-nums mb-2">
                    {svc.num}
                  </p>
                  <h3 className="text-xl font-semibold text-ink group-hover:text-accent transition-colors">
                    {effectiveLang === "kn-IN" ? svc.titleKn : tx(svc.title)}
                  </h3>
                  <p className="text-sm text-ink-muted mt-2 leading-relaxed">{tx(svc.desc)}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent group-hover:translate-x-0.5 transition-transform">
                  <span>{tx(svc.cta)}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Karnataka Five Guarantees Ledger */}
      <section className="py-14 sm:py-20 border-b border-line bg-canvas">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
                {tx("Karnataka State Guarantees")}
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
                {t.services.guaranteeTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("schemes")}
              className="text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4 cursor-pointer self-start sm:self-auto"
            >
              {tx("View all 12 schemes")} →
            </button>
          </div>

          <div className="overflow-x-auto bg-surface border border-line rounded-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-line bg-surface-muted text-xs uppercase tracking-wider text-ink-subtle">
                  <th className="py-3.5 px-5 font-medium">{tx("Scheme")}</th>
                  <th className="py-3.5 px-5 font-medium">{tx("Beneficiary Focus")}</th>
                  <th className="py-3.5 px-5 font-medium">{tx("Benefit")}</th>
                  <th className="py-3.5 px-5 font-medium">{tx("Official Portal")}</th>
                  <th className="py-3.5 px-5 font-medium text-right">{tx("Action")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {guarantees.map((g) => (
                  <tr key={g.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-semibold text-ink">
                        {effectiveLang === "kn-IN" ? g.titleKn : tx(g.titleEn)}
                      </div>
                      <div className="text-xs text-ink-subtle">
                        {effectiveLang === "kn-IN" ? g.titleEn : g.titleEn}
                      </div>
                    </td>
                    <td className="py-4 px-5 text-ink-muted max-w-xs">
                      {effectiveLang === "kn-IN" ? g.benefitSummaryKn : tx(g.benefitSummaryEn)}
                    </td>
                    <td className="py-4 px-5 font-mono font-medium text-accent tabular-nums whitespace-nowrap">
                      {tx(g.benefitAmount)}
                    </td>
                    <td className="py-4 px-5 text-xs text-ink-subtle whitespace-nowrap">
                      <a
                        href={g.portalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-ink underline underline-offset-2"
                      >
                        {g.portalLabel}
                      </a>
                    </td>
                    <td className="py-4 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          onQuickAsk(
                            effectiveLang === "kn-IN"
                              ? `${g.titleKn} (${g.titleEn}) ಯೋಜನೆಯ ಪ್ರಯೋಜನ, ಅರ್ಹತೆ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳ ಬಗ್ಗೆ ಸುಲಭವಾಗಿ ತಿಳಿಸಿ.`
                              : `Explain ${g.titleEn} benefits, eligibility, and required documents clearly.`
                          )
                        }
                        className="text-xs font-medium text-accent hover:text-accent-hover underline underline-offset-4 cursor-pointer"
                      >
                        {tx("Ask Voice Guide")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Everyday Citizen Focus Strips */}
      <section className="py-14 sm:py-20 bg-surface">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="mb-8">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
              {tx("Quick Guidance")}
            </p>
            <h2 className="text-3xl font-semibold text-ink tracking-tight">
              {tx("Support Across Karnataka")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                key: "farmer",
                img: FARMER_IMAGE,
                alt: "Karnataka farmer standing in green paddy fields near Mysuru",
                kicker: "Farmers",
                title: "PM Kisan, FRUITS ID & scholarships",
                desc: "Understand ₹6,000 yearly farmer support and Raitha Vidya Nidhi higher-education aid.",
                prompt:
                  effectiveLang === "kn-IN"
                    ? "ರೈತರಿಗೆ ಕರ್ನಾಟಕದಲ್ಲಿ ಯಾವ ಪ್ರಮುಖ ಯೋಜನೆಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ ಲಭ್ಯವಿದೆ?"
                    : "What major schemes and scholarships are available for farmers in Karnataka?",
              },
              {
                key: "women",
                img: WOMEN_IMAGE,
                alt: "Two Kannada women reading a booklet together on a sunlit veranda",
                kicker: "Women & Families",
                title: "Gruha Lakshmi, Shakti & savings",
                desc: "Clear steps for ₹2,000 monthly DBT, free state bus travel, and Sukanya Samriddhi.",
                prompt:
                  effectiveLang === "kn-IN"
                    ? "ಮಹಿಳೆಯರಿಗಾಗಿ ಗೃಹ ಲಕ್ಷ್ಮಿ, ಶಕ್ತಿ ಮತ್ತು ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆಗಳ ಬಗ್ಗೆ ತಿಳಿಸಿ."
                    : "Explain Gruha Lakshmi, Shakti, and Sukanya Samriddhi schemes for women in Karnataka.",
              },
              {
                key: "kiosk",
                img: KIOSK_IMAGE,
                alt: "Citizen advisor assisting a senior citizen at a rural Karnataka helpdesk",
                kicker: "Gram One & Seniors",
                title: "Prepared before visiting Seva Sindhu",
                desc: "Confirm Sandhya Suraksha pension papers and check nearby service centers on Maps.",
                prompt:
                  effectiveLang === "kn-IN"
                    ? "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಪಿಂಚಣಿಗೆ ಮತ್ತು ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್‌ಗೆ ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ಏನು ದಾಖಲೆ ಕೊಂಡೊಯ್ಯಬೇಕು?"
                    : "What documents should I carry to Gram One for Sandhya Suraksha pension and Ayushman card?",
              },
            ].map((card) => (
              <article key={card.key} className="flex flex-col">
                <div className="aspect-[4/3] rounded-lg overflow-hidden bg-surface-muted border border-line mb-4">
                  {!imgErrors[card.key] ? (
                    <img
                      src={card.img}
                      alt={tx(card.alt)}
                      referrerPolicy="no-referrer"
                      onError={() => setImgErrors((p) => ({ ...p, [card.key]: true }))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-center text-sm text-ink-muted">
                      {tx(card.kicker)}
                    </div>
                  )}
                </div>
                <p className="text-xs text-ink-subtle mb-1">{tx(card.kicker)}</p>
                <h3 className="text-lg font-semibold text-ink">{tx(card.title)}</h3>
                <p className="text-sm text-ink-muted mt-1.5 leading-relaxed flex-1">
                  {tx(card.desc)}
                </p>
                <button
                  type="button"
                  onClick={() => onQuickAsk(card.prompt)}
                  className="mt-4 self-start text-sm font-medium text-accent hover:text-accent-hover underline underline-offset-4 cursor-pointer"
                >
                  {tx("Ask about this")} →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
