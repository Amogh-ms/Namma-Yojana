import { useEffect, useRef, useState } from "react";
import {
  Mic,
  Square,
  Upload,
  Loader2,
  Copy,
  Check,
  Download,
  AlertCircle,
} from "lucide-react";
import { VoiceAgent } from "../components/VoiceAgent";
import { LANGUAGE_OPTIONS } from "../data/schemes";
import { useTranslation } from "../context/TranslationContext";
import { CitizenProfile, LanguageCode, PageRoute } from "../types";

interface LiveVoicePageProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  citizenProfile: CitizenProfile | null;
  onClearProfile: () => void;
  queuedPrompt: { text: string; nonce: number } | null;
  focusMicNonce: number;
  initialTab?: "chatbot" | "translate" | "transcribe";
  onNavigate: (page: PageRoute) => void;
}

const TARGET_LANGS = LANGUAGE_OPTIONS.filter((l) => l.code !== "auto").map((l) => ({
  code: l.code.split("-")[0],
  bcp47: l.code,
  label: `${l.nativeLabel} (${l.englishLabel})`,
}));

function floatToInt16Base64(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

function base64PcmToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 0x8000;
  }
  return float32;
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = "";
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export function LiveVoicePage({
  language,
  onLanguageChange,
  citizenProfile,
  onClearProfile,
  queuedPrompt,
  focusMicNonce,
  initialTab = "chatbot",
  onNavigate,
}: LiveVoicePageProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<"chatbot" | "translate" | "transcribe">(initialTab);

  // Live Translation State (gemini-4-live-translate)
  const [targetCode, setTargetCode] = useState("kn");
  const [isTranslating, setIsTranslating] = useState(false);
  const [translateStatus, setTranslateStatus] = useState("Idle");
  const [translateInputLog, setTranslateInputLog] = useState<string[]>([]);
  const [translateOutputLog, setTranslateOutputLog] = useState<string[]>([]);
  const [translateError, setTranslateError] = useState<string | null>(null);
  const translateWsRef = useRef<WebSocket | null>(null);
  const translateInputCtxRef = useRef<AudioContext | null>(null);
  const translateOutputCtxRef = useRef<AudioContext | null>(null);
  const translateStreamRef = useRef<MediaStream | null>(null);
  const translateNextTimeRef = useRef<number>(0);

  // Live Transcription State (gemini-3.5-transcribe-live)
  const [transcribeLang, setTranscribeLang] = useState<LanguageCode>("auto");
  const [isLiveTranscribing, setIsLiveTranscribing] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [finalTranscript, setFinalTranscript] = useState("");
  const [transcribeError, setTranscribeError] = useState<string | null>(null);
  const transcribeWsRef = useRef<WebSocket | null>(null);
  const transcribeCtxRef = useRef<AudioContext | null>(null);
  const transcribeStreamRef = useRef<MediaStream | null>(null);

  // Uploaded Audio File Transcription (gemini-3.5-transcribe)
  const [uploadingFile, setUploadingFile] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [copiedTranscript, setCopiedTranscript] = useState(false);

  useEffect(() => {
    return () => {
      stopLiveTranslation();
      stopLiveTranscription();
    };
  }, []);

  function stopLiveTranslation() {
    translateWsRef.current?.close();
    translateWsRef.current = null;
    translateStreamRef.current?.getTracks().forEach((t) => t.stop());
    translateStreamRef.current = null;
    if (translateInputCtxRef.current) {
      void translateInputCtxRef.current.close();
      translateInputCtxRef.current = null;
    }
    if (translateOutputCtxRef.current) {
      void translateOutputCtxRef.current.close();
      translateOutputCtxRef.current = null;
    }
    translateNextTimeRef.current = 0;
    setIsTranslating(false);
    setTranslateStatus("Idle");
  }

  async function startLiveTranslation() {
    setTranslateError(null);
    setTranslateStatus("Connecting...");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      translateStreamRef.current = stream;

      const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
      const ws = new WebSocket(`${proto}//${window.location.host}/live-translate?target=${encodeURIComponent(targetCode)}&voice=Kore`);
      translateWsRef.current = ws;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      translateInputCtxRef.current = inputCtx;
      translateOutputCtxRef.current = outputCtx;
      translateNextTimeRef.current = outputCtx.currentTime;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data) as {
            status?: string;
            inputTranscript?: string;
            outputTranscript?: string;
            audio?: string;
            interrupted?: boolean;
            error?: string;
          };
          if (msg.error) {
            setTranslateError(msg.error);
            stopLiveTranslation();
            return;
          }
          if (msg.status === "ready") {
            setTranslateStatus("Listening & translating live");
          }
          if (msg.inputTranscript) {
            setTranslateInputLog((prev) => [...prev.slice(-14), msg.inputTranscript!]);
          }
          if (msg.outputTranscript) {
            setTranslateOutputLog((prev) => [...prev.slice(-14), msg.outputTranscript!]);
          }
          if (msg.audio && translateOutputCtxRef.current) {
            const ctx = translateOutputCtxRef.current;
            const samples = base64PcmToFloat32(msg.audio);
            const buffer = ctx.createBuffer(1, samples.length, 24000);
            buffer.getChannelData(0).set(samples);
            const src = ctx.createBufferSource();
            src.buffer = buffer;
            src.connect(ctx.destination);
            const startAt = Math.max(ctx.currentTime, translateNextTimeRef.current);
            src.start(startAt);
            translateNextTimeRef.current = startAt + buffer.duration;
          }
          if (msg.interrupted && translateOutputCtxRef.current) {
            translateNextTimeRef.current = translateOutputCtxRef.current.currentTime;
          }
        } catch {
          // Ignore malformed WS chunk
        }
      };

      ws.onerror = () => {
        setTranslateError("Could not connect to live translation service.");
        stopLiveTranslation();
      };

      ws.onclose = () => {
        setIsTranslating(false);
      };

      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      source.connect(processor);
      processor.connect(inputCtx.destination);

      processor.onaudioprocess = (e) => {
        if (translateWsRef.current?.readyState === WebSocket.OPEN) {
          const base64 = floatToInt16Base64(e.inputBuffer.getChannelData(0));
          translateWsRef.current.send(JSON.stringify({ audio: base64 }));
        }
      };

      setIsTranslating(true);
    } catch {
      setTranslateError("Microphone permission denied or audio device unavailable.");
      stopLiveTranslation();
    }
  }

  function stopLiveTranscription() {
    transcribeWsRef.current?.close();
    transcribeWsRef.current = null;
    transcribeStreamRef.current?.getTracks().forEach((t) => t.stop());
    transcribeStreamRef.current = null;
    if (transcribeCtxRef.current) {
      void transcribeCtxRef.current.close();
      transcribeCtxRef.current = null;
    }
    setInterimText("");
    setIsLiveTranscribing(false);
  }

  async function startLiveTranscription() {
    setTranscribeError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      transcribeStreamRef.current = stream;

      const proto = window.location.protocol === "https:" ? "wss:" : "ws:";
      const ws = new WebSocket(`${proto}//${window.location.host}/live-transcribe?lang=${encodeURIComponent(transcribeLang)}`);
      transcribeWsRef.current = ws;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      transcribeCtxRef.current = inputCtx;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data) as {
            interimTranscript?: string;
            transcript?: string;
            error?: string;
          };
          if (msg.error) {
            setTranscribeError(msg.error);
            stopLiveTranscription();
            return;
          }
          if (msg.interimTranscript) {
            setInterimText(msg.interimTranscript);
          }
          if (msg.transcript) {
            setFinalTranscript((prev) => (prev ? `${prev} ${msg.transcript}` : msg.transcript!));
            setInterimText("");
          }
        } catch {
          // Ignore malformed WS chunk
        }
      };

      ws.onerror = () => {
        setTranscribeError("Could not connect to live transcription stream.");
        stopLiveTranscription();
      };

      const source = inputCtx.createMediaStreamSource(stream);
      const processor = inputCtx.createScriptProcessor(4096, 1, 1);
      source.connect(processor);
      processor.connect(inputCtx.destination);

      processor.onaudioprocess = (e) => {
        if (transcribeWsRef.current?.readyState === WebSocket.OPEN) {
          const base64 = floatToInt16Base64(e.inputBuffer.getChannelData(0));
          transcribeWsRef.current.send(JSON.stringify({ audio: base64 }));
        }
      };

      setIsLiveTranscribing(true);
    } catch {
      setTranscribeError("Microphone permission denied or audio device unavailable.");
      stopLiveTranscription();
    }
  }

  async function handleFileUpload(file: File | null) {
    if (!file) return;
    setTranscribeError(null);
    setUploadingFile(true);
    setUploadedFileName(file.name);

    try {
      const buffer = await file.arrayBuffer();
      const audioBase64 = arrayBufferToBase64(buffer);
      const response = await fetch("/api/transcribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audioBase64,
          mimeType: file.type || "audio/mp3",
          language: transcribeLang,
          includeSummary: true,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.transcript) {
        throw new Error(data.error || "Could not transcribe uploaded audio.");
      }
      setFinalTranscript((prev) =>
        prev ? `${prev}\n\n[${file.name}]\n${data.transcript}` : data.transcript
      );
    } catch (err) {
      setTranscribeError(err instanceof Error ? err.message : "Audio file upload failed.");
    } finally {
      setUploadingFile(false);
    }
  }

  async function handleCopyTranscript() {
    if (!finalTranscript.trim()) return;
    try {
      await navigator.clipboard.writeText(finalTranscript);
      setCopiedTranscript(true);
      setTimeout(() => setCopiedTranscript(false), 1800);
    } catch {
      // Clipboard blocked
    }
  }

  function handleDownloadTranscript() {
    if (!finalTranscript.trim()) return;
    const blob = new Blob([finalTranscript], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "namma-yojana-transcript.txt";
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
          <span className="text-ink">{t("Live Voice & Audio Hub")}</span>
        </nav>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-line mb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
              {t("Voice, Speech Translation & Transcription")}
            </p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-ink tracking-tight">
              {t("All-Language Voice Hub")}
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Voice tools"
            className="inline-flex items-center gap-1 p-1 bg-surface-muted rounded-lg w-fit"
          >
            {[
              { id: "chatbot", label: "Scheme Chatbot" },
              { id: "translate", label: "Live Translation" },
              { id: "transcribe", label: "Transcribe Audio" },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as "chatbot" | "translate" | "transcribe")}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-surface text-ink shadow-xs"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab 1: Full All-Language Chatbot */}
      {activeTab === "chatbot" && (
        <div className="-mt-8">
          <VoiceAgent
            language={language}
            onLanguageChange={onLanguageChange}
            citizenProfile={citizenProfile}
            onClearProfile={onClearProfile}
            queuedPrompt={queuedPrompt}
            focusMicNonce={focusMicNonce}
          />
        </div>
      )}

      {/* Tab 2: Real-Time Speech-to-Speech Translation */}
      {activeTab === "translate" && (
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-4">
          <div className="bg-surface border border-line rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-line">
              <div>
                <h2 className="text-2xl font-semibold text-ink">
                  {t("Real-Time Speech-to-Speech Translator")}
                </h2>
                <p className="text-sm text-ink-muted mt-1">
                  {t("Speak in any language and hear instant translated audio playback — ideal for Gram One / Karnataka One citizen desks.")}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Target translation language"
                  value={targetCode}
                  disabled={isTranslating}
                  onChange={(e) => setTargetCode(e.target.value)}
                  className="bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink cursor-pointer disabled:opacity-60"
                >
                  {TARGET_LANGS.map((l) => (
                    <option key={l.code} value={l.code}>
                      {t("Translate to")}: {l.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => (isTranslating ? stopLiveTranslation() : void startLiveTranslation())}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    isTranslating
                      ? "bg-ink text-white"
                      : "bg-accent hover:bg-accent-hover text-white"
                  }`}
                >
                  {isTranslating ? (
                    <>
                      <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                      <span>{t("Stop Interpreter")}</span>
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" aria-hidden="true" />
                      <span>{t("Start Live Translation")}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <p className="text-xs text-ink-subtle">
              {t("Session state")}: <strong className="text-ink">{t(translateStatus)}</strong> · {t("Input: 16kHz PCM · Output: 24kHz PCM speech")}
            </p>

            {translateError && (
              <div className="flex items-start gap-2 text-sm text-accent bg-accent-soft px-4 py-2.5 rounded-md">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t(translateError)}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-canvas border border-line rounded-lg p-5 min-h-[220px]">
                <h3 className="text-xs font-medium uppercase tracking-wider text-ink-subtle mb-3">
                  {t("What You Spoke (Input)")}
                </h3>
                {translateInputLog.length === 0 ? (
                  <p className="text-sm text-ink-subtle">
                    {t("Press Start Live Translation and begin speaking clearly into your microphone.")}
                  </p>
                ) : (
                  <div className="space-y-2 text-sm text-ink leading-relaxed">
                    {translateInputLog.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-canvas border border-line rounded-lg p-5 min-h-[220px]">
                <h3 className="text-xs font-medium uppercase tracking-wider text-accent mb-3">
                  {t("Live Translation (Spoken & Text)")}
                </h3>
                {translateOutputLog.length === 0 ? (
                  <p className="text-sm text-ink-subtle">
                    {t("Translated speech plays automatically and appears here in real time.")}
                  </p>
                ) : (
                  <div className="space-y-2 text-sm text-ink leading-relaxed">
                    {translateOutputLog.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Live Streaming & File Audio Transcription */}
      {activeTab === "transcribe" && (
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-4">
          <div className="bg-surface border border-line rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-line">
              <div>
                <h2 className="text-2xl font-semibold text-ink">
                  {t("Live & Uploaded Audio Transcription")}
                </h2>
                <p className="text-sm text-ink-muted mt-1">
                  {t("Stream your microphone live for instant text, or upload recorded MP3, WAV, M4A, or WEBM audio files.")}
                </p>
              </div>

              <select
                aria-label="Transcription language"
                value={transcribeLang}
                disabled={isLiveTranscribing}
                onChange={(e) => setTranscribeLang(e.target.value as LanguageCode)}
                className="bg-canvas border border-line-strong rounded-md px-3 py-2 text-sm text-ink cursor-pointer"
              >
                {LANGUAGE_OPTIONS.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeLabel} — {l.englishLabel}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  isLiveTranscribing ? stopLiveTranscription() : void startLiveTranscription()
                }
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  isLiveTranscribing
                    ? "bg-ink text-white"
                    : "bg-accent hover:bg-accent-hover text-white"
                }`}
              >
                {isLiveTranscribing ? (
                  <>
                    <Square className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>{t("Stop Live Mic")}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>{t("Start Live Mic")}</span>
                  </>
                )}
              </button>

              <label className="inline-flex items-center gap-2 px-4 py-2.5 border border-line-strong bg-canvas hover:bg-surface-muted text-ink text-sm font-medium rounded-md cursor-pointer transition-colors whitespace-nowrap">
                {uploadingFile ? (
                  <Loader2 className="w-4 h-4 animate-spin text-accent" aria-hidden="true" />
                ) : (
                  <Upload className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {uploadingFile
                    ? `${t("Transcribing")} ${uploadedFileName}...`
                    : t("Upload Audio File")}
                </span>
                <input
                  type="file"
                  accept="audio/*,.mp3,.wav,.m4a,.webm,.ogg"
                  className="hidden"
                  onChange={(e) => {
                    void handleFileUpload(e.target.files?.[0] ?? null);
                    e.target.value = "";
                  }}
                />
              </label>

              {finalTranscript && (
                <>
                  <button
                    type="button"
                    onClick={() => void handleCopyTranscript()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink border border-line-strong rounded-md hover:bg-surface-muted cursor-pointer"
                  >
                    {copiedTranscript ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedTranscript ? t("Copied") : t("Copy")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadTranscript}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink border border-line-strong rounded-md hover:bg-surface-muted cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t("Download .txt")}</span>
                  </button>
                </>
              )}
            </div>

            {transcribeError && (
              <div className="flex items-start gap-2 text-sm text-accent bg-accent-soft px-4 py-2.5 rounded-md">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t(transcribeError)}</span>
              </div>
            )}

            <div className="bg-canvas border border-line rounded-lg p-5 min-h-[220px]">
              <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle mb-3">
                {t("Transcript Output")}
              </p>
              {!finalTranscript && !interimText ? (
                <p className="text-sm text-ink-subtle">
                  {t("Your live speech or uploaded audio transcript will appear here in Kannada or your chosen Indian language.")}
                </p>
              ) : (
                <div className="space-y-2 text-[15px] text-ink leading-relaxed whitespace-pre-wrap">
                  <span>{finalTranscript}</span>
                  {interimText && <span className="text-ink-subtle italic"> {interimText}</span>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
