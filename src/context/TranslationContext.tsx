import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { LanguageCode } from "../types";

type EffectiveLanguage = Exclude<LanguageCode, "auto">;

interface TranslationContextValue {
  language: LanguageCode;
  effectiveLang: EffectiveLanguage;
  t: (text: string) => string;
  isTranslating: boolean;
  translationError: string | null;
}

const TranslationContext = createContext<TranslationContextValue>({
  language: "kn-IN",
  effectiveLang: "kn-IN",
  t: (text: string) => text,
  isTranslating: false,
  translationError: null,
});

const STORAGE_PREFIX = "namma_yojana_tx_v1_";
const BATCH_CHUNK_SIZE = 70;
const DEBOUNCE_MS = 85;

function loadLangCache(lang: EffectiveLanguage): Record<string, string> {
  if (lang === "en-IN") return {};
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${lang}`);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

function saveLangCache(lang: EffectiveLanguage, map: Record<string, string>) {
  if (lang === "en-IN") return;
  try {
    // Keep cache compact per language
    const entries = Object.entries(map);
    const trimmed = entries.length > 650 ? Object.fromEntries(entries.slice(-650)) : map;
    localStorage.setItem(`${STORAGE_PREFIX}${lang}`, JSON.stringify(trimmed));
  } catch {
    // Ignore storage quota errors
  }
}

function shouldSkipTranslation(raw: string): boolean {
  const s = raw.trim();
  if (!s) return true;
  if (s.length <= 1) return true;
  // Pure numbers, prices, punctuation, codes, or bare URLs
  if (/^[\d\s.,:/+%₹\-()·•→←#]+$/.test(s)) return true;
  if (/^https?:\/\/\S+$/i.test(s)) return true;
  if (/^[a-z0-9-]+\.(gov|nic|org|in|com)(\/\S*)?$/i.test(s)) return true;
  return false;
}

export function TranslationProvider({
  language,
  children,
}: {
  language: LanguageCode;
  children: ReactNode;
}) {
  const effectiveLang: EffectiveLanguage = language === "auto" ? "kn-IN" : language;

  const [cacheVersion, setCacheVersion] = useState(0);
  const [activeRequests, setActiveRequests] = useState(0);
  const [translationError, setTranslationError] = useState<string | null>(null);

  const cachesRef = useRef<Partial<Record<EffectiveLanguage, Record<string, string>>>>({});
  const requestedRef = useRef<Set<string>>(new Set());
  const pendingRef = useRef<Map<EffectiveLanguage, Set<string>>>(new Map());
  const timerRef = useRef<number | null>(null);
  const currentLangRef = useRef<EffectiveLanguage>(effectiveLang);

  currentLangRef.current = effectiveLang;

  // Hydrate cache for current language and update document lang attribute
  useEffect(() => {
    if (!cachesRef.current[effectiveLang]) {
      cachesRef.current[effectiveLang] = loadLangCache(effectiveLang);
    }
    const shortLang = effectiveLang.split("-")[0] || "kn";
    document.documentElement.lang = shortLang;
    setTranslationError(null);
    setCacheVersion((v) => v + 1);
  }, [effectiveLang]);

  const flushQueue = useCallback(async () => {
    timerRef.current = null;
    const lang = currentLangRef.current;
    if (lang === "en-IN") return;

    const bucket = pendingRef.current.get(lang);
    if (!bucket || bucket.size === 0) return;

    const allQueued = Array.from(bucket);
    bucket.clear();

    const chunks: string[][] = [];
    for (let i = 0; i < allQueued.length; i += BATCH_CHUNK_SIZE) {
      chunks.push(allQueued.slice(i, i + BATCH_CHUNK_SIZE));
    }

    for (const chunk of chunks) {
      setActiveRequests((n) => n + 1);
      try {
        const res = await fetch("/api/translate-batch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            texts: chunk,
            targetLanguage: lang,
          }),
        });
        const data = (await res.json()) as { translations?: string[]; error?: string };
        if (!res.ok || !Array.isArray(data.translations)) {
          throw new Error(data.error || "Translation failed.");
        }

        if (!cachesRef.current[lang]) {
          cachesRef.current[lang] = loadLangCache(lang);
        }
        const targetMap = cachesRef.current[lang]!;
        let updated = false;

        chunk.forEach((src, idx) => {
          const translated = data.translations?.[idx];
          if (typeof translated === "string" && translated.trim()) {
            targetMap[src] = translated.trim();
            updated = true;
          }
        });

        if (updated) {
          saveLangCache(lang, targetMap);
          setCacheVersion((v) => v + 1);
        }
        setTranslationError(null);
      } catch (err) {
        // Allow retry on next language switch
        chunk.forEach((src) => requestedRef.current.delete(`${lang}::${src}`));
        setTranslationError(
          err instanceof Error ? err.message : "Could not translate all page text."
        );
      } finally {
        setActiveRequests((n) => Math.max(0, n - 1));
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const t = useCallback(
    (text: string): string => {
      // Reference cacheVersion so consumers re-render after batch fills
      void cacheVersion;
      if (!text) return text;
      const trimmed = text.trim();
      const lang = currentLangRef.current;
      if (lang === "en-IN" || shouldSkipTranslation(trimmed)) {
        return text;
      }

      if (!cachesRef.current[lang]) {
        cachesRef.current[lang] = loadLangCache(lang);
      }
      const hit = cachesRef.current[lang]?.[trimmed];
      if (hit) {
        return hit;
      }

      const key = `${lang}::${trimmed}`;
      if (!requestedRef.current.has(key)) {
        requestedRef.current.add(key);
        let bucket = pendingRef.current.get(lang);
        if (!bucket) {
          bucket = new Set();
          pendingRef.current.set(lang, bucket);
        }
        bucket.add(trimmed);
        if (timerRef.current === null) {
          timerRef.current = window.setTimeout(() => {
            void flushQueue();
          }, DEBOUNCE_MS);
        }
      }

      return text;
    },
    [cacheVersion, flushQueue]
  );

  const value = useMemo<TranslationContextValue>(
    () => ({
      language,
      effectiveLang,
      t,
      isTranslating: activeRequests > 0,
      translationError,
    }),
    [activeRequests, effectiveLang, language, t, translationError]
  );

  return (
    <TranslationContext.Provider value={value}>{children}</TranslationContext.Provider>
  );
}

export function useTranslation() {
  return useContext(TranslationContext);
}
