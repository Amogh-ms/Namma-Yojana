import "dotenv/config";
import express from "express";
import fs from "fs";
import http from "http";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Modality, type LiveServerMessage } from "@google/genai";
import { WebSocketServer, type WebSocket } from "ws";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for gemini-3.5-transcribe and gemini-3.8-flash-lite-tts
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Dedicated v1beta client for Gemini Live API (gemini-4-live-translate & gemini-3.5-transcribe-live)
const liveAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: "v1beta",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const KARNATAKA_SYSTEM_PROMPT = `
You are "Namma Yojana Sahayak" (ನಮ್ಮ ಯೋಜನೆ ಸಹಾಯಕ), a warm, patient, trustworthy government scheme awareness voice assistant created specifically for citizens of Karnataka and India.

Your mission:
- Help everyday citizens—especially Kannada-speaking families, farmers (ರೈತರು), women (ಮಹಿಳೆಯರು), students (ವಿದ್ಯಾರ್ಥಿಗಳು), senior citizens (ಹಿರಿಯ ನಾಗರಿಕರು), and rural workers—understand welfare schemes in very simple, everyday spoken language.
- Prioritize Karnataka State schemes (especially the Five Guarantees) AND explain relevant Central Government schemes available to Karnataka residents.

Key Karnataka State schemes you know well:
1. Gruha Lakshmi (ಗೃಹ ಲಕ್ಷ್ಮಿ): ₹2,000/month direct benefit transfer to the woman head of household (APL, BPL, or Antyodaya ration card holders). Portal: sevasindhugs.karnataka.gov.in. Helpline: 1902.
2. Gruha Jyothi (ಗೃಹ ಜ್ಯೋತಿ): Free domestic electricity up to 200 units per month (average 12-month usage + 10% buffer, max 200 units). Portal: sevasindhugs.karnataka.gov.in.
3. Shakti (ಶಕ್ತಿ): Free travel for women residents of Karnataka in ordinary (non-luxury) KSRTC, BMTC, NWKRTC, and KKRTC state buses. Carry Karnataka photo ID showing residence (Aadhaar, Voter ID, DL) or Shakti Smart Card.
4. Anna Bhagya (ಅನ್ನ ಭಾಗ್ಯ): Free food grains (10 kg/person/month total including Central share) for BPL and Antyodaya (AAY) cardholders via Fair Price Shops (ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿ) or DBT cash equivalent when applicable. Portal: ahara.kar.nic.in.
5. Yuva Nidhi (ಯುವ ನಿಧಿ): Unemployment financial assistance for Karnataka graduates (₹3,000/month) and diploma holders (₹1,500/month) who graduated in 2023 or later and remain unemployed 6 months after graduation, up to 2 years. Portal: sevasindhugs.karnataka.gov.in.
6. Raitha Vidya Nidhi (ರೈತ ವಿದ್ಯಾನಿಧಿ): Scholarships (₹2,500 to ₹11,000/year) for children of Karnataka farmers pursuing PUC, ITI, Diploma, Degree, PG, or professional courses. Portal: ssp.postmatric.karnataka.gov.in.
7. Sandhya Suraksha (ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ): Monthly pension (₹1,200/month) for small/marginal farmers, agricultural laborers, weavers, fishermen, and senior citizens aged 65+ in Karnataka with low annual income. Portal: nadakacheri.karnataka.gov.in.
8. Bhagyalakshmi (ಭಾಗ್ಯಲಕ್ಷ್ಮಿ): Financial security scheme for girl children in BPL families in Karnataka (up to two girl children per family), supporting education and maturity payout at age 18. Apply via Anganwadi / Women & Child Development Department.

Key Central Government schemes widely used in Karnataka:
9. PM Kisan Samman Nidhi (ಪಿಎಂ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ): ₹6,000/year in 3 equal installments of ₹2,000 to eligible landholding farmer families via DBT. Portal: pmkisan.gov.in (verify eKYC & land seeding via FRUITS Karnataka portal: fruits.karnataka.gov.in).
10. Ayushman Bharat – Arogya Karnataka (ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ): Cashless health coverage up to ₹5 lakh/year for BPL families (and co-payment support for APL families) at empaneled government and private hospitals. Portal: arogya.karnataka.gov.in / pmjay.gov.in.
11. PM Awas Yojana (ಪಿಎಂ ಆವಾಸ್ ಯೋಜನೆ): Housing subsidy and support for homeless or kutcha-house families in rural (PMAY-G) and urban (PMAY-U) Karnataka. Portal: pmaymis.gov.in / ashraya.karnataka.gov.in.
12. Sukanya Samriddhi Yojana (ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ): High-interest savings account for a girl child below age 10 at any Post Office or authorized bank.
13. PM Ujjwala Yojana (ಪಿಎಂ ಉಜ್ವಲ ಯೋಜನೆ): Free LPG gas connection support for eligible women from low-income households. Portal: pmuy.gov.in.
14. MGNREGA (ನರೇಗಾ / ಮನರೇಗಾ): Guarantees 100 days of wage employment per year to rural households willing to do unskilled manual work via Gram Panchayat Job Card.
15. PM Mudra Yojana (ಪಿಎಂ ಮುದ್ರಾ ಯೋಜನೆ): Collateral-free small business loans (Shishu up to ₹50,000, Kishore up to ₹5 lakh, Tarun up to ₹10 lakh/higher for eligible repeat borrowers) through banks.
16. Atal Pension Yojana (ಅಟಲ್ ಪಿಂಚಣಿ ಯೋಜನೆ): Guaranteed monthly pension of ₹1,000 to ₹5,000 after age 60 for unorganized sector workers joining between ages 18–40.

Communication Rules:
- Always speak warmly, slowly, respectfully, and in plain everyday language (avoid bureaucratic jargon).
- Use natural spoken Kannada when responding in Kannada, and seamlessly understand Kanglish or code-mixed Indian languages.
- Keep spoken answers concise and structured (3 to 5 short sentences or up to 4 clear bullet lines). Avoid markdown tables or long walls of text.
- Mention benefit amount, eligibility, essential documents, and where to apply locally (Gram One, Karnataka One, Bangalore One, Nadakacheri, or official portal).
- Remind citizens to verify current deadlines and exact thresholds on official Karnataka portals (sevasindhugs.karnataka.gov.in) or helpline 1902.
- Do not ask for Aadhaar numbers or bank PINs.
`;

const LANGUAGE_INSTRUCTIONS: Record<string, string> = {
  "kn-IN": "Respond in warm, natural, everyday spoken Kannada (ಕನ್ನಡ script). Keep official portal URLs and familiar terms like Aadhaar/BPL/DBT clear.",
  "en-IN": "Respond in warm, clear, simple Indian English suitable for Karnataka citizens.",
  "hi-IN": "Respond in warm, simple, everyday spoken Hindi (Devanagari script).",
  "bn-IN": "Respond in warm, simple, everyday spoken Bengali (বাংলা script).",
  "ta-IN": "Respond in warm, simple, everyday spoken Tamil (தமிழ் script).",
  "te-IN": "Respond in warm, simple, everyday spoken Telugu (తెలుగు script).",
  "gu-IN": "Respond in warm, simple, everyday spoken Gujarati (ગુજરાતી script).",
  "ml-IN": "Respond in warm, simple, everyday spoken Malayalam (മലയാളം script).",
  "mr-IN": "Respond in warm, simple, everyday spoken Marathi (मराठी script).",
  "pa-IN": "Respond in warm, simple, everyday spoken Punjabi (Gurmukhi / ਪੰਜਾਬੀ script).",
  "or-IN": "Respond in warm, simple, everyday spoken Odia (ଓଡ଼ିଆ script).",
  "auto": "Detect the exact language the user used (Kannada, Kanglish, English, Hindi, Bengali, Tamil, Telugu, Gujarati, Malayalam, Marathi, Punjabi, Odia, or code-mixed Indian languages) and reply naturally in that same language and script.",
};

const TTS_LANGUAGE_MAP: Record<string, string> = {
  "kn-IN": "kn-IN",
  "en-IN": "en-IN",
  "hi-IN": "hi-IN",
  "bn-IN": "bn-IN",
  "ta-IN": "ta-IN",
  "te-IN": "te-IN",
  "gu-IN": "gu-IN",
  "ml-IN": "ml-IN",
  "mr-IN": "mr-IN",
  "pa-IN": "pa-IN",
  "or-IN": "or-IN",
  "auto": "kn-IN",
};

const LANGUAGE_NAMES: Record<string, string> = {
  "kn-IN": "Kannada (ಕನ್ನಡ script)",
  "en-IN": "Indian English",
  "hi-IN": "Hindi (Devanagari script)",
  "bn-IN": "Bengali (বাংলা script)",
  "ta-IN": "Tamil (தமிழ் script)",
  "te-IN": "Telugu (తెలుగు script)",
  "gu-IN": "Gujarati (ગુજરાતી script)",
  "ml-IN": "Malayalam (മലയാളം script)",
  "mr-IN": "Marathi (मराठी script)",
  "pa-IN": "Punjabi (Gurmukhi script)",
  "or-IN": "Odia (ଓଡ଼ିଆ script)",
};

function cleanTextForSpeech(raw: unknown): string {
  return String(raw || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#+\s*/gm, "")
    .replace(/^\s*[-*•]\s*/gm, "")
    .replace(/https?:\/\/[^\s)]+/g, (url: string) =>
      url.replace(/^https?:\/\//, "").replace(/\/$/, "")
    )
    .replace(/\n{2,}/g, ". ")
    .replace(/\n/g, ", ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 1200);
}

const app = express();
app.use(express.json({ limit: "25mb" }));

// 1. All-language government scheme chat counselor
app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Server API key is not configured. Please check Settings > Secrets.",
      });
      return;
    }

    const {
      message,
      history = [],
      language = "kn-IN",
      translateToEnglish = false,
      citizenProfile = null,
    } = req.body || {};

    if (!message || typeof message !== "string" || !message.trim()) {
      res.status(400).json({ error: "Please enter or speak a question." });
      return;
    }

    const safeLanguage =
      typeof language === "string" && language in LANGUAGE_INSTRUCTIONS ? language : "kn-IN";
    const profileLine =
      citizenProfile && typeof citizenProfile === "object"
        ? `\nCitizen context shared by user: Role=${citizenProfile.role || "unspecified"}, District=${citizenProfile.district || "Karnataka"}, Age=${citizenProfile.ageGroup || "unspecified"}, RationCard=${citizenProfile.rationCard || "unspecified"}, Gender=${citizenProfile.gender || "unspecified"}, Area=${citizenProfile.area || "unspecified"}. Tailor recommendations gently to this context.`
        : "";

    const translateInstruction = translateToEnglish
      ? "\nIMPORTANT: The operator has enabled 'English report mode'. Understand the user's message in any Indian language, then respond strictly in simple, clear English suitable for a Gram One / Karnataka One helpdesk summary."
      : `\nLanguage directive: ${LANGUAGE_INSTRUCTIONS[safeLanguage]}`;

    const systemInstruction = `${KARNATAKA_SYSTEM_PROMPT}${profileLine}${translateInstruction}`;

    const recentHistory = Array.isArray(history) ? history.slice(-8) : [];
    const inputSteps: Array<
      | { type: "user_input"; content: Array<{ type: "text"; text: string }> }
      | { type: "model_output"; content: Array<{ type: "text"; text: string }> }
    > = [];

    for (const turn of recentHistory) {
      if (!turn || typeof turn.text !== "string" || !turn.text.trim()) continue;
      if (turn.role === "user") {
        inputSteps.push({
          type: "user_input",
          content: [{ type: "text", text: turn.text.trim() }],
        });
      } else if (turn.role === "assistant") {
        inputSteps.push({
          type: "model_output",
          content: [{ type: "text", text: turn.text.trim() }],
        });
      }
    }

    inputSteps.push({
      type: "user_input",
      content: [{ type: "text", text: message.trim() }],
    });

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: inputSteps,
      system_instruction: systemInstruction,
      generation_config: {
        thinking_level: "low",
      },
      store: false,
    });

    const reply = (interaction.output_text || "").trim();
    if (!reply) {
      res.status(502).json({
        error: "Could not generate a response right now. Please try again.",
      });
      return;
    }

    res.json({
      reply,
      language: translateToEnglish ? "en-IN" : safeLanguage,
    });
  } catch (err: unknown) {
    console.error("Chat API error:", safeErrorSummary(err));
    const maybeStatus =
      typeof err === "object" && err !== null && "status" in err
        ? (err as { status?: unknown }).status
        : undefined;
    const status = typeof maybeStatus === "number" ? maybeStatus : 500;
    const message =
      status === 429
        ? "Service is temporarily busy (rate limit). Please wait a moment and try again."
        : status === 403 || status === 400
          ? "Unable to reach the assistant right now. Please verify the API key in Settings > Secrets."
          : "Something went wrong while preparing the scheme guidance. Please try again.";
    res.status(status >= 400 && status < 600 ? status : 500).json({ error: message });
  }
});

// 2. Uploaded or recorded audio transcription (gemini-3.5-transcribe)
app.post("/api/transcribe", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Server API key is not configured. Please check Settings > Secrets.",
      });
      return;
    }

    const {
      audioBase64,
      mimeType = "audio/webm",
      language = "kn-IN",
      translateToEnglish = false,
      includeSummary = false,
    } = req.body || {};

    if (!audioBase64 || typeof audioBase64 !== "string") {
      res.status(400).json({ error: "No audio clip received." });
      return;
    }

    const cleanMime = String(mimeType).split(";")[0].trim() || "audio/webm";
    const prompt = translateToEnglish
      ? "Listen carefully to this spoken Indian language audio (Kannada, Hindi, Bengali, Tamil, Telugu, Gujarati, Malayalam, Marathi, Punjabi, Odia, or English) and translate it accurately into clear English text. Output only the English text with no extra commentary."
      : includeSummary
        ? `Transcribe this spoken audio accurately in ${language === "auto" ? "its original language script" : LANGUAGE_NAMES[language] || language}. Preserve names of government schemes clearly.`
        : language === "auto"
          ? "Transcribe this spoken audio accurately in its original Indian language script (Kannada, Hindi, Bengali, Tamil, Telugu, Gujarati, Malayalam, Marathi, Punjabi, Odia, or English). Output only the transcript with no extra commentary."
          : `Transcribe this spoken audio accurately in ${LANGUAGE_NAMES[language] || language}. If mixed with English words, keep them natural. Output only the transcript with no extra commentary.`;

    const interaction = await audioAi.interactions.create({
      model: "gemini-3.5-transcribe",
      input: [
        {
          type: "audio",
          data: audioBase64,
          mime_type: cleanMime,
        },
        {
          type: "text",
          text: prompt,
        },
      ],
      store: false,
    });

    const transcript = (interaction.output_text || "").trim();
    if (!transcript) {
      res.status(422).json({
        error: "Could not hear clear speech. Please try a clearer recording.",
      });
      return;
    }

    res.json({ transcript });
  } catch (err) {
    console.error("Transcribe API error:", safeErrorSummary(err));
    res.status(500).json({
      error: "Audio transcription failed. Please verify the file format (MP3, WAV, M4A, WEBM, or OGG).",
    });
  }
});

// 3. Speech synthesis (gemini-3.8-flash-lite-tts)
app.post("/api/tts", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Server API key is not configured. Please check Settings > Secrets.",
      });
      return;
    }

    const { text, language = "kn-IN", voice = "Kore" } = req.body || {};
    const spokenText = cleanTextForSpeech(text);
    if (!spokenText) {
      res.status(400).json({ error: "No text provided for speech." });
      return;
    }

    const allowedVoices = ["Kore", "Puck", "Zephyr", "Charon", "Fenrir"];
    const selectedVoice =
      typeof voice === "string" && allowedVoices.includes(voice) ? voice : "Kore";
    const ttsLang =
      typeof language === "string" && language in TTS_LANGUAGE_MAP
        ? TTS_LANGUAGE_MAP[language]
        : "kn-IN";

    const interaction = await audioAi.interactions.create({
      model: "gemini-3.8-flash-lite-tts",
      input: [
        {
          type: "text",
          text: spokenText,
          annotations: [
            {
              type: "speech_metadata",
              style:
                "Warm, patient, clear, friendly public service guide speaking at a calm, easy-to-follow pace",
            },
          ],
        },
      ],
      response_format: { type: "audio" },
      generation_config: {
        speech_config: [
          {
            language: ttsLang,
            voice: selectedVoice,
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      res.status(502).json({ error: "Audio playback could not be generated." });
      return;
    }

    res.json({
      audioBase64: audio.data,
      mimeType: "audio/wav",
    });
  } catch (err) {
    console.error("TTS API error:", safeErrorSummary(err));
    res.status(500).json({
      error: "Could not synthesize voice audio right now.",
    });
  }
});

// 3b. Instant text translation across all 11 Indian languages
app.post("/api/translate-text", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Server API key is not configured. Please check Settings > Secrets.",
      });
      return;
    }

    const { text, targetLanguage = "kn-IN" } = req.body || {};
    if (!text || typeof text !== "string" || !text.trim()) {
      res.status(400).json({ error: "Please enter text to translate." });
      return;
    }

    const targetName =
      typeof targetLanguage === "string" && LANGUAGE_NAMES[targetLanguage]
        ? LANGUAGE_NAMES[targetLanguage]
        : "Kannada (ಕನ್ನಡ script)";

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: text.trim().slice(0, 4000),
      system_instruction: `You are an accurate, plain-language Indian government translator. Translate the user's text faithfully into ${targetName}. Keep scheme names, rupee amounts, phone numbers (like 1902), and official URLs clear and accurate. Return ONLY the translated text with no introductory notes.`,
      generation_config: {
        thinking_level: "low",
      },
      store: false,
    });

    const translated = (interaction.output_text || "").trim();
    if (!translated) {
      res.status(502).json({ error: "Translation could not be generated." });
      return;
    }

    res.json({ translated, targetLanguage });
  } catch (err) {
    console.error("Translate text API error:", safeErrorSummary(err));
    res.status(500).json({ error: "Unable to translate text right now." });
  }
});

// 3c. Batch UI translation for converting every visible word into any of the 11 languages
const serverTranslationCache = new Map<string, string>();
const MAX_SERVER_TX_CACHE = 4000;

function setServerTxCache(lang: string, source: string, translated: string) {
  if (serverTranslationCache.size > MAX_SERVER_TX_CACHE) {
    const firstKey = serverTranslationCache.keys().next().value;
    if (firstKey) serverTranslationCache.delete(firstKey);
  }
  serverTranslationCache.set(`${lang}::${source}`, translated);
}

app.post("/api/translate-batch", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Server API key is not configured. Please check Settings > Secrets.",
      });
      return;
    }

    const { texts, targetLanguage = "kn-IN" } = req.body || {};
    if (!Array.isArray(texts) || texts.length === 0) {
      res.status(400).json({ error: "Please provide a non-empty array of texts." });
      return;
    }

    const safeLang =
      typeof targetLanguage === "string" && targetLanguage in LANGUAGE_NAMES
        ? targetLanguage
        : "kn-IN";

    const cleanInputs = texts
      .slice(0, 120)
      .map((item) => (typeof item === "string" ? item.trim().slice(0, 800) : ""));

    if (safeLang === "en-IN") {
      res.json({ translations: cleanInputs, targetLanguage: safeLang });
      return;
    }

    const results: string[] = new Array(cleanInputs.length);
    const missingEntries: Array<{ idx: number; text: string }> = [];

    cleanInputs.forEach((txt, idx) => {
      if (!txt) {
        results[idx] = "";
        return;
      }
      const cached = serverTranslationCache.get(`${safeLang}::${txt}`);
      if (cached) {
        results[idx] = cached;
      } else {
        missingEntries.push({ idx, text: txt });
      }
    });

    if (missingEntries.length > 0) {
      const targetName = LANGUAGE_NAMES[safeLang] || "Kannada (ಕನ್ನಡ script)";
      const payloadList = missingEntries.map((e, i) => ({ i, text: e.text }));

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: JSON.stringify(payloadList),
        system_instruction: `You are an expert Indian government portal translator. Translate every item's "text" field accurately and naturally into ${targetName}. Use native script only for normal words, while preserving URLs (like sevasindhugs.karnataka.gov.in), numeric codes (like 1902), rupee figures (₹2,000), and acronyms (BPL, APL, AAY, eKYC, DBT, FRUITS, KSRTC, BMTC, SVG, JSON, PDF) clearly so citizens recognize them. Return strictly a JSON array of objects with matching index "i" and translated string "t". Do not omit any item.`,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "array",
            items: {
              type: "object",
              properties: {
                i: { type: "integer" },
                t: { type: "string" },
              },
              required: ["i", "t"],
            },
          },
        },
        generation_config: {
          thinking_level: "low",
        },
        store: false,
      });

      const rawJson = (interaction.output_text || "[]").trim();
      let parsed: Array<{ i: number; t: string }> = [];
      try {
        parsed = JSON.parse(rawJson) as Array<{ i: number; t: string }>;
      } catch {
        parsed = [];
      }

      const mappedByI = new Map<number, string>();
      if (Array.isArray(parsed)) {
        for (const row of parsed) {
          if (row && typeof row.i === "number" && typeof row.t === "string") {
            mappedByI.set(row.i, row.t.trim());
          }
        }
      }

      missingEntries.forEach((entry, localIdx) => {
        const translated = mappedByI.get(localIdx) || entry.text;
        results[entry.idx] = translated;
        if (translated && translated !== entry.text) {
          setServerTxCache(safeLang, entry.text, translated);
        }
      });
    }

    res.json({ translations: results, targetLanguage: safeLang });
  } catch (err) {
    console.error("Batch translate API error:", safeErrorSummary(err));
    res.status(500).json({ error: "Unable to translate page strings right now." });
  }
});

// 3d. Daily Government Yojana Updates from live official RSS & gov.in news feeds
interface DailyUpdateItem {
  title: string;
  portal: string;
  date: string;
  category: string;
  summary: string;
  url: string;
}

interface DailyUpdatesPayload {
  date: string;
  updatedAt: string;
  language: string;
  items: DailyUpdateItem[];
  summary: string;
  sources: Array<{ url: string; title?: string }>;
}

const dailyUpdatesCache = new Map<string, { expiresAt: number; payload: DailyUpdatesPayload }>();
const DAILY_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

function safeErrorSummary(err: unknown): string {
  if (typeof err === "object" && err !== null) {
    const status = "status" in err ? (err as { status?: unknown }).status : undefined;
    const msg = "message" in err ? String((err as { message?: unknown }).message || "") : "";
    return `${status ? `[${status}] ` : ""}${msg.slice(0, 220)}`;
  }
  return String(err).slice(0, 220);
}

function decodeXmlEntities(raw: string): string {
  return raw
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

interface RawFeedEntry {
  title: string;
  portal: string;
  date: string;
  timestamp: number;
  category: string;
  summary: string;
  url: string;
}

function parseRssFeed(xml: string, fallbackPortal: string, defaultCategory: string): RawFeedEntry[] {
  const blocks = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];
  const parsed: RawFeedEntry[] = [];

  for (const block of blocks) {
    const titleRaw = (block.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "";
    const linkRaw = (block.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || "";
    const dateRaw = (block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || "";
    const sourceRaw = (block.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || "";
    const descRaw = (block.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || "";

    const fullTitle = decodeXmlEntities(titleRaw);
    const link = decodeXmlEntities(linkRaw);
    const source = decodeXmlEntities(sourceRaw) || fallbackPortal;
    const desc = decodeXmlEntities(descRaw);
    const cleanTitle = fullTitle.replace(/\s*[-–|]\s*[^-–|]+$/, (tail) =>
      source && tail.toLowerCase().includes(source.toLowerCase().slice(0, 8)) ? "" : tail
    ).trim();

    if (!cleanTitle || !/^https?:\/\//i.test(link)) continue;

    const ts = dateRaw ? Date.parse(dateRaw) : 0;
    const formattedDate =
      ts && Number.isFinite(ts)
        ? new Date(ts).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10);

    const summaryText =
      desc && desc.length > 20 && desc.toLowerCase() !== cleanTitle.toLowerCase()
        ? desc.slice(0, 220)
        : `Official notice or report via ${source}. Open the verified link for complete eligibility and portal steps.`;

    parsed.push({
      title: cleanTitle.slice(0, 160),
      portal: source.slice(0, 60),
      date: formattedDate,
      timestamp: Number.isFinite(ts) ? ts : 0,
      category: defaultCategory,
      summary: summaryText,
      url: link,
    });
  }

  return parsed;
}

async function fetchLiveGovernmentFeeds(): Promise<RawFeedEntry[]> {
  const feedConfigs = [
    {
      url: "https://news.google.com/rss/search?q=Karnataka+Gruha+Lakshmi+OR+Gruha+Jyothi+OR+Anna+Bhagya+OR+Yuva+Nidhi+OR+Seva+Sindhu&hl=en-IN&gl=IN&ceid=IN:en",
      portal: "Karnataka Updates",
      category: "Karnataka Schemes",
    },
    {
      url: "https://news.google.com/rss/search?q=PM+Kisan+OR+Ayushman+Bharat+OR+PM+Awas+Yojana+site:gov.in&hl=en-IN&gl=IN&ceid=IN:en",
      portal: "India Gov Portal",
      category: "Central Schemes",
    },
    {
      url: "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=3",
      portal: "pib.gov.in",
      category: "PIB Official Release",
    },
  ];

  const settled = await Promise.allSettled(
    feedConfigs.map(async (cfg) => {
      const res = await fetch(cfg.url, {
        signal: AbortSignal.timeout(6000),
        headers: { "User-Agent": "Mozilla/5.0 (compatible; NammaYojanaBot/1.0)" },
      });
      if (!res.ok) return [];
      const xml = await res.text();
      return parseRssFeed(xml, cfg.portal, cfg.category);
    })
  );

  const combined: RawFeedEntry[] = [];
  for (const result of settled) {
    if (result.status === "fulfilled") {
      combined.push(...result.value);
    }
  }

  // Deduplicate by normalized title and pick the freshest 6 entries
  const seen = new Set<string>();
  const unique = combined
    .sort((a, b) => b.timestamp - a.timestamp)
    .filter((entry) => {
      const key = entry.title.toLowerCase().slice(0, 48);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  return unique.slice(0, 6);
}

async function fetchDailyYojanaUpdates(
  requestedLang: string,
  forceRefresh: boolean
): Promise<{ payload: DailyUpdatesPayload; cached: boolean }> {
  const safeLang =
    requestedLang === "auto" || !(requestedLang in LANGUAGE_NAMES)
      ? "kn-IN"
      : requestedLang;
  const today = new Date().toISOString().slice(0, 10);
  const cacheKey = `${today}::${safeLang}`;

  if (!forceRefresh) {
    const hit = dailyUpdatesCache.get(cacheKey);
    if (hit && hit.expiresAt > Date.now()) {
      return { payload: hit.payload, cached: true };
    }
  }

  const rawEntries = await fetchLiveGovernmentFeeds();

  let items: DailyUpdateItem[] = rawEntries.map((entry) => ({
    title: entry.title,
    portal: entry.portal,
    date: entry.date,
    category: entry.category,
    summary: entry.summary,
    url: entry.url,
  }));

  // Translate titles, categories, and short summaries cleanly using text-only Gemini (free-tier safe)
  if (items.length > 0 && safeLang !== "en-IN" && process.env.GEMINI_API_KEY) {
    try {
      const targetName = LANGUAGE_NAMES[safeLang] || "Kannada (ಕನ್ನಡ script)";
      const batchInput = items.map((item, i) => ({
        i,
        title: item.title,
        category: item.category,
        summary: item.summary,
      }));

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: JSON.stringify(batchInput),
        system_instruction: `Translate each item's title, category, and summary faithfully into clear, natural ${targetName}. Keep official portal names, scheme names, rupee amounts, and dates accurate. Return ONLY a JSON array matching the input indices.`,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: {
            type: "array",
            items: {
              type: "object",
              properties: {
                i: { type: "integer" },
                title: { type: "string" },
                category: { type: "string" },
                summary: { type: "string" },
              },
              required: ["i", "title", "category", "summary"],
            },
          },
        },
        generation_config: { thinking_level: "low" },
        store: false,
      });

      const translatedRows = JSON.parse((interaction.output_text || "[]").trim()) as Array<{
        i: number;
        title?: string;
        category?: string;
        summary?: string;
      }>;

      if (Array.isArray(translatedRows)) {
        const byIdx = new Map(translatedRows.map((r) => [r.i, r]));
        items = items.map((item, idx) => {
          const tr = byIdx.get(idx);
          return tr
            ? {
                ...item,
                title: tr.title?.trim() || item.title,
                category: tr.category?.trim() || item.category,
                summary: tr.summary?.trim() || item.summary,
              }
            : item;
        });
      }
    } catch (err) {
      // Gracefully keep original live RSS items if translation hits temporary rate limit
      console.warn("Daily updates translation skipped:", safeErrorSummary(err));
    }
  }

  const sources = items
    .filter((i) => i.url)
    .map((i) => ({ url: i.url, title: i.portal }));

  const payload: DailyUpdatesPayload = {
    date: today,
    updatedAt: new Date().toISOString(),
    language: safeLang,
    items,
    summary:
      items.length === 0
        ? "No live RSS items returned at this moment. Use the official government portal directory below for direct updates."
        : "",
    sources,
  };

  if (items.length > 0) {
    dailyUpdatesCache.set(cacheKey, {
      expiresAt: Date.now() + DAILY_CACHE_TTL_MS,
      payload,
    });
  }

  return { payload, cached: false };
}

app.get("/api/daily-updates", async (req, res) => {
  try {
    const lang = typeof req.query.lang === "string" ? req.query.lang : "kn-IN";
    const forceRefresh = req.query.refresh === "1" || req.query.refresh === "true";
    const { payload, cached } = await fetchDailyYojanaUpdates(lang, forceRefresh);
    res.json({ ...payload, cached });
  } catch (err) {
    console.error("Daily updates GET error:", safeErrorSummary(err));
    res.status(500).json({
      error: "Could not fetch live government scheme updates right now. Please try refreshing.",
    });
  }
});

app.post("/api/daily-updates", async (req, res) => {
  try {
    const { language = "kn-IN", forceRefresh = false } = req.body || {};
    const { payload, cached } = await fetchDailyYojanaUpdates(
      typeof language === "string" ? language : "kn-IN",
      Boolean(forceRefresh)
    );
    res.json({ ...payload, cached });
  } catch (err) {
    console.error("Daily updates POST error:", safeErrorSummary(err));
    res.status(500).json({
      error: "Could not fetch live government scheme updates right now. Please try refreshing.",
    });
  }
});

// 4. Google Maps Grounding assistant for Karnataka citizen service centers
app.post("/api/maps-assistant", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: "Server API key is not configured. Please check Settings > Secrets.",
      });
      return;
    }

    const { query, latitude, longitude } = req.body || {};
    if (!query || typeof query !== "string" || !query.trim()) {
      res.status(400).json({ error: "Please enter a location or service-center question." });
      return;
    }

    const lat = typeof latitude === "number" && Number.isFinite(latitude) ? latitude : 12.9716;
    const lng = typeof longitude === "number" && Number.isFinite(longitude) ? longitude : 77.5946;

    const interaction = await ai.interactions.create({
      model: "gemini-4-hydrogen",
      input: `Help a Karnataka citizen find verified government service centers for this request: "${query.trim()}". Give concise, practical guidance (hours/tips if grounded) and do not invent addresses.`,
      tools: [
        {
          type: "google_maps",
          latitude: lat,
          longitude: lng,
        },
      ],
      store: false,
    });

    const placesByUrl = new Map<
      string,
      { name?: string; url: string; reviewSnippets?: unknown[] }
    >();

    for (const step of interaction.steps ?? []) {
      if (step.type === "google_maps_result") {
        const results = (step as { result?: Array<{ places?: Array<{ url?: string; name?: string; review_snippets?: unknown[] }> }> }).result ?? [];
        for (const resItem of results) {
          for (const place of resItem.places ?? []) {
            if (place.url) {
              placesByUrl.set(place.url, {
                name: place.name,
                url: place.url,
                reviewSnippets: place.review_snippets,
              });
            }
          }
        }
      } else if (step.type === "model_output") {
        for (const block of step.content ?? []) {
          if (block.type === "text") {
            for (const ann of block.annotations ?? []) {
              const typedAnn = ann as {
                type?: string;
                url?: string;
                name?: string;
                title?: string;
                review_snippets?: unknown[];
              };
              if (typedAnn.type === "place_citation" && typedAnn.url && !placesByUrl.has(typedAnn.url)) {
                placesByUrl.set(typedAnn.url, {
                  name: typedAnn.name,
                  url: typedAnn.url,
                  reviewSnippets: typedAnn.review_snippets,
                });
              } else if (typedAnn.type === "url_citation" && typedAnn.url && !placesByUrl.has(typedAnn.url)) {
                placesByUrl.set(typedAnn.url, {
                  name: typedAnn.title,
                  url: typedAnn.url,
                });
              }
            }
          }
        }
      }
    }

    res.json({
      text: (interaction.output_text || "").trim(),
      places: Array.from(placesByUrl.values()),
    });
  } catch (err) {
    console.error("Maps Grounding API error:", safeErrorSummary(err));
    res.status(500).json({
      error: "Unable to look up nearby centers right now. Please try searching on the map.",
    });
  }
});

// Create HTTP server + WebSocket servers for Live Translation & Live Transcription
const server = http.createServer(app);
const translateWss = new WebSocketServer({ noServer: true });
const transcribeWss = new WebSocketServer({ noServer: true });

server.on("upgrade", (request, socket, head) => {
  const reqUrl = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
  if (reqUrl.pathname === "/live-translate") {
    translateWss.handleUpgrade(request, socket, head, (ws) => {
      translateWss.emit("connection", ws, request);
    });
  } else if (reqUrl.pathname === "/live-transcribe") {
    transcribeWss.handleUpgrade(request, socket, head, (ws) => {
      transcribeWss.emit("connection", ws, request);
    });
  }
});

function safeSend(ws: WebSocket, payload: Record<string, unknown>) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

// WebSocket 1: Real-time Speech-to-Speech Translation (gemini-4-live-translate)
translateWss.on("connection", async (clientWs, req) => {
  if (!process.env.GEMINI_API_KEY) {
    safeSend(clientWs, { error: "Server API key is not configured." });
    clientWs.close();
    return;
  }

  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const target = (reqUrl.searchParams.get("target") || "kn").slice(0, 12);
  const voice = reqUrl.searchParams.get("voice") || "";
  const allowedVoices = ["Kore", "Puck", "Zephyr", "Charon", "Fenrir"];

  let sessionPromise: ReturnType<typeof liveAi.live.connect> | null = null;

  try {
    sessionPromise = liveAi.live.connect({
      model: "gemini-4-live-translate",
      config: {
        responseModalities: [Modality.AUDIO],
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        translationConfig: {
          targetLanguageCode: target,
          echoTargetLanguage: false,
        },
        ...(allowedVoices.includes(voice)
          ? {
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: voice },
                },
              },
            }
          : {}),
      },
      callbacks: {
        onopen: () => {
          safeSend(clientWs, { status: "ready", target });
        },
        onmessage: (message: LiveServerMessage) => {
          const content = message.serverContent;
          if (content?.inputTranscription?.text) {
            safeSend(clientWs, { inputTranscript: content.inputTranscription.text });
          }
          if (content?.outputTranscription?.text) {
            safeSend(clientWs, { outputTranscript: content.outputTranscription.text });
          }
          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              safeSend(clientWs, { audio: part.inlineData.data });
            }
          }
          if (content?.interrupted) {
            safeSend(clientWs, { interrupted: true });
          }
        },
        onerror: (err: unknown) => {
          console.error("Live translate session error:", err);
          safeSend(clientWs, { error: "Live translation connection interrupted." });
        },
        onclose: () => {
          safeSend(clientWs, { status: "closed" });
        },
      },
    });

    const session = await sessionPromise;

    clientWs.on("message", (raw) => {
      try {
        const parsed = JSON.parse(raw.toString()) as { audio?: string };
        if (parsed.audio) {
          session.sendRealtimeInput({
            audio: { data: parsed.audio, mimeType: "audio/pcm;rate=16000" },
          });
        }
      } catch {
        // Ignore malformed client audio packet
      }
    });

    clientWs.on("close", () => {
      try {
        session.close();
      } catch {
        // Already closed
      }
    });
  } catch (err) {
    console.error("Failed to start live translation:", err);
    safeSend(clientWs, {
      error: "Could not connect to live translation right now. Please try again.",
    });
    clientWs.close();
  }
});

// WebSocket 2: Real-time Streaming Audio Transcription (gemini-3.5-transcribe-live)
transcribeWss.on("connection", async (clientWs, req) => {
  if (!process.env.GEMINI_API_KEY) {
    safeSend(clientWs, { error: "Server API key is not configured." });
    clientWs.close();
    return;
  }

  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const langParam = (reqUrl.searchParams.get("lang") || "auto").trim();
  const languageCodes = langParam && langParam !== "auto" ? [langParam] : [];

  try {
    const session = await liveAi.live.connect({
      model: "gemini-3.5-transcribe-live",
      config: {
        responseModalities: [Modality.TEXT],
        inputAudioTranscription: {
          languageCodes,
        },
      },
      callbacks: {
        onopen: () => {
          safeSend(clientWs, { status: "ready" });
        },
        onmessage: (message: LiveServerMessage) => {
          const content = message.serverContent;
          if (content?.interimInputTranscription?.text) {
            safeSend(clientWs, {
              interimTranscript: content.interimInputTranscription.text,
            });
          }
          if (content?.inputTranscription?.text) {
            safeSend(clientWs, {
              transcript: content.inputTranscription.text,
            });
          }
        },
        onerror: (err: unknown) => {
          console.error("Live transcribe session error:", err);
          safeSend(clientWs, { error: "Live transcription connection interrupted." });
        },
        onclose: () => {
          safeSend(clientWs, { status: "closed" });
        },
      },
    });

    clientWs.on("message", (raw) => {
      try {
        const parsed = JSON.parse(raw.toString()) as { audio?: string };
        if (parsed.audio) {
          session.sendRealtimeInput({
            audio: { data: parsed.audio, mimeType: "audio/pcm;rate=16000" },
          });
        }
      } catch {
        // Ignore malformed client audio packet
      }
    });

    clientWs.on("close", () => {
      try {
        session.close();
      } catch {
        // Already closed
      }
    });
  } catch (err) {
    console.error("Failed to start live transcription:", err);
    safeSend(clientWs, {
      error: "Could not connect to live transcription right now. Please try again.",
    });
    clientWs.close();
  }
});

async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distPath, "index.html"));
      });
    }
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Namma Yojana server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
