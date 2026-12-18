import { useEffect, useRef, useState } from "react";
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  Square,
  RotateCcw,
  Loader2,
  AlertCircle,
  Download,
} from "lucide-react";
import { ChatMessage, CitizenProfile, LanguageCode } from "../types";
import { LANGUAGE_OPTIONS } from "../data/schemes";
import { useTranslation } from "../context/TranslationContext";

interface VoiceAgentProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  citizenProfile: CitizenProfile | null;
  onClearProfile: () => void;
  queuedPrompt: { text: string; nonce: number } | null;
  focusMicNonce: number;
}

const VOICE_OPTIONS = [
  { id: "Kore", label: "Warm Female (Kore)" },
  { id: "Puck", label: "Calm Male (Puck)" },
  { id: "Zephyr", label: "Clear Neutral (Zephyr)" },
];

function formatTime(): string {
  return new Date().toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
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

export function VoiceAgent({
  language,
  onLanguageChange,
  citizenProfile,
  onClearProfile,
  queuedPrompt,
  focusMicNonce,
}: VoiceAgentProps) {
  const { t, effectiveLang } = useTranslation();
  const currentLangObj =
    LANGUAGE_OPTIONS.find((l) => l.code === language) ?? LANGUAGE_OPTIONS[0];

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome-kn",
      role: "assistant",
      text: LANGUAGE_OPTIONS[0].greeting,
      timestamp: formatTime(),
      language: "kn-IN",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [translateToEnglish, setTranslateToEnglish] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState("Kore");
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);
  const micButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastProcessedNonceRef = useRef<number>(0);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isSending, isTranscribing]);

  useEffect(() => {
    if (focusMicNonce > 0) {
      micButtonRef.current?.focus();
    }
  }, [focusMicNonce]);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === "assistant" && prev[0].language !== language) {
        return [
          {
            id: `welcome-${language}-${Date.now()}`,
            role: "assistant",
            text: currentLangObj.greeting,
            timestamp: formatTime(),
            language,
          },
        ];
      }
      return prev;
    });
  }, [language, currentLangObj.greeting]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  function stopAudio() {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
    setSpeakingMessageId(null);
  }

  async function playSpeech(messageId: string, text: string, msgLang: LanguageCode) {
    if (speakingMessageId === messageId) {
      stopAudio();
      return;
    }

    stopAudio();
    setErrorMsg(null);
    setLoadingAudioId(messageId);

    try {
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text,
          language: msgLang,
          voice: selectedVoice,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.audioBase64) {
        throw new Error(data.error || "Unable to play speech right now.");
      }

      const audio = new Audio(`data:${data.mimeType || "audio/wav"};base64,${data.audioBase64}`);
      activeAudioRef.current = audio;
      setSpeakingMessageId(messageId);

      audio.onended = () => {
        setSpeakingMessageId(null);
        activeAudioRef.current = null;
      };
      audio.onerror = () => {
        setSpeakingMessageId(null);
        activeAudioRef.current = null;
        setErrorMsg("Audio playback failed in this browser.");
      };

      await audio.play();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Speech playback failed.";
      setErrorMsg(msg);
      setSpeakingMessageId(null);
    } finally {
      setLoadingAudioId(null);
    }
  }

  async function sendMessage(rawText: string, overrideLang?: LanguageCode) {
    const clean = rawText.trim();
    if (!clean || isSending) return;

    const targetLang = overrideLang ?? language;
    setErrorMsg(null);
    setInputText("");

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: clean,
      timestamp: formatTime(),
      language: targetLang,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setIsSending(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: clean,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          language: targetLang,
          translateToEnglish,
          citizenProfile,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Could not get scheme guidance right now.");
      }

      const replyLang: LanguageCode = data.language || targetLang;
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: data.reply,
        timestamp: formatTime(),
        language: replyLang,
        isTranslated: translateToEnglish,
      };

      setMessages((prev) => [...prev, assistantMsg]);

      if (autoSpeak) {
        void playSpeech(assistantMsg.id, assistantMsg.text, replyLang);
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : "Network error. Please try again.";
      setErrorMsg(msg);
    } finally {
      setIsSending(false);
    }
  }

  useEffect(() => {
    if (queuedPrompt && queuedPrompt.nonce !== lastProcessedNonceRef.current) {
      lastProcessedNonceRef.current = queuedPrompt.nonce;
      void sendMessage(queuedPrompt.text, language);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queuedPrompt]);

  function handleLanguageSwitch(newLang: LanguageCode) {
    if (newLang === language) return;
    stopAudio();
    onLanguageChange(newLang);
    setErrorMsg(null);
    const preset = LANGUAGE_OPTIONS.find((l) => l.code === newLang) ?? LANGUAGE_OPTIONS[0];
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].role === "assistant") {
        return [
          {
            id: `welcome-${newLang}-${Date.now()}`,
            role: "assistant",
            text: preset.greeting,
            timestamp: formatTime(),
            language: newLang,
          },
        ];
      }
      return [
        ...prev,
        {
          id: `switch-${newLang}-${Date.now()}`,
          role: "assistant",
          text: preset.greeting,
          timestamp: formatTime(),
          language: newLang,
        },
      ];
    });
  }

  function handleResetChat() {
    stopAudio();
    setErrorMsg(null);
    setMessages([
      {
        id: `welcome-reset-${Date.now()}`,
        role: "assistant",
        text: currentLangObj.greeting,
        timestamp: formatTime(),
        language,
      },
    ]);
  }

  function handleExportSummary() {
    const lines = messages.map(
      (m) => `[${m.timestamp}] ${m.role === "user" ? "Citizen" : "Namma Yojana"}:\n${m.text}\n`
    );
    const header = `Namma Yojana — Karnataka Scheme Guidance Summary\nLanguage: ${currentLangObj.englishLabel}\nOfficial Verification: https://sevasindhugs.karnataka.gov.in | Helpline: 1902\n\n`;
    const blob = new Blob([header + lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "namma-yojana-summary.txt";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function toggleRecording() {
    setErrorMsg(null);

    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    stopAudio();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setErrorMsg(
        "Microphone access is not available in this browser. Please type your question below."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const preferredTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
      const supportedType = preferredTypes.find((t) =>
        typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(t)
      );

      const recorder = supportedType
        ? new MediaRecorder(stream, { mimeType: supportedType })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;

        const mimeType = recorder.mimeType || "audio/webm";
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });

        if (audioBlob.size < 800) {
          setErrorMsg("Recording was too short. Please tap the mic and speak clearly.");
          return;
        }

        setIsTranscribing(true);
        try {
          const buffer = await audioBlob.arrayBuffer();
          const audioBase64 = arrayBufferToBase64(buffer);

          const response = await fetch("/api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audioBase64,
              mimeType,
              language,
              translateToEnglish,
            }),
          });

          const data = await response.json();
          if (!response.ok || !data.transcript) {
            throw new Error(data.error || "Could not transcribe your voice.");
          }

          await sendMessage(data.transcript, language);
        } catch (err) {
          const msg =
            err instanceof Error
              ? err.message
              : "Voice transcription failed. Please type your question.";
          setErrorMsg(msg);
        } finally {
          setIsTranscribing(false);
        }
      };

      recorder.start();
      setIsRecording(true);
    } catch {
      setErrorMsg(
        "Microphone permission was denied. Please allow mic access or type your question."
      );
      setIsRecording(false);
    }
  }

  return (
    <section id="voice-agent" className="scroll-mt-20 py-14 sm:py-20 border-b border-line">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">
              {t("All-Language Voice Chatbot · 11 Indian Languages + Auto")}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold text-ink tracking-tight">
              {effectiveLang === "kn-IN"
                ? "ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ, ಸುಲಭವಾಗಿ ತಿಳಿಯಿರಿ"
                : t("Ask by Voice, Understand Easily")}
            </h2>
            <p className="text-base text-ink-muted mt-2 leading-relaxed">
              {t("Speak or type in Kannada, English, Hindi, Tamil, Telugu, Malayalam, Marathi, Bengali, Gujarati, Punjabi, Odia, or Auto-detect. Replies are answered simply and read aloud.")}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm text-ink-muted">
            <button
              type="button"
              onClick={handleExportSummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line-strong bg-surface hover:bg-surface-muted rounded-md text-xs font-medium text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              {t("Save Notes")}
            </button>
            <button
              type="button"
              onClick={handleResetChat}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-line-strong bg-surface hover:bg-surface-muted rounded-md text-xs font-medium text-ink transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t("New Conversation")}
            </button>
          </div>
        </div>

        {/* Language & Audio Toolbar */}
        <div className="bg-surface border border-line rounded-xl overflow-hidden">
          <div className="px-4 sm:px-6 py-3.5 bg-surface-muted border-b border-line space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
              <span className="text-xs font-medium text-ink-subtle shrink-0 whitespace-nowrap">
                {t("All languages (11 + Auto)")}:
              </span>
              <div
                role="group"
                aria-label="Select conversation language"
                className="flex flex-wrap items-center gap-1"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      title={opt.englishLabel}
                      onClick={() => handleLanguageSwitch(opt.code)}
                      className={`px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? "bg-accent text-white"
                          : "text-ink-muted hover:text-ink hover:bg-surface"
                      }`}
                    >
                      {opt.nativeLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2.5 border-t border-line flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-xs text-ink-muted">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <label className="inline-flex items-center gap-2 cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={autoSpeak}
                    onChange={(e) => {
                      setAutoSpeak(e.target.checked);
                      if (!e.target.checked) stopAudio();
                    }}
                    className="accent-accent w-4 h-4 rounded cursor-pointer"
                  />
                  <span>{t("Read replies aloud")}</span>
                </label>

                <label
                  className="inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  title="Mirroring Saaras translate mode: speak any Indian language, get English report text"
                >
                  <input
                    type="checkbox"
                    checked={translateToEnglish}
                    onChange={(e) => setTranslateToEnglish(e.target.checked)}
                    className="accent-accent w-4 h-4 rounded cursor-pointer"
                  />
                  <span>{t("English report mode")}</span>
                </label>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-ink-subtle whitespace-nowrap">
                  {t("Active")}:{" "}
                  <strong className="text-ink font-medium">{currentLangObj.nativeLabel}</strong>
                </span>
                <select
                  aria-label="Assistant voice"
                  value={selectedVoice}
                  onChange={(e) => setSelectedVoice(e.target.value)}
                  className="bg-surface border border-line-strong rounded-md px-2.5 py-1 text-xs text-ink font-medium cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
                >
                  {VOICE_OPTIONS.map((v) => (
                    <option key={v.id} value={v.id}>
                      {t(v.label)}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {citizenProfile && (
            <div className="px-5 sm:px-6 py-2.5 bg-forest-soft border-b border-line flex flex-wrap items-center justify-between gap-2 text-xs text-forest">
              <span>
                {t("Tailoring advice for")}:{" "}
                <strong className="font-semibold">{t(citizenProfile.role)}</strong>
                {" · "}
                {citizenProfile.ageGroup} · {t("Card")}: {citizenProfile.rationCard.toUpperCase()} ·{" "}
                {t(citizenProfile.gender)} · {t(citizenProfile.area)}
              </span>
              <button
                type="button"
                onClick={onClearProfile}
                className="underline hover:no-underline font-medium cursor-pointer whitespace-nowrap"
              >
                {t("Clear profile")}
              </button>
            </div>
          )}

          {/* Conversation Canvas */}
          <div className="px-5 sm:px-8 py-6 min-h-[300px] max-h-[460px] overflow-y-auto space-y-6">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              const isPlaying = speakingMessageId === msg.id;
              const isLoadingAudio = loadingAudioId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div className="flex items-center gap-2 text-xs text-ink-subtle mb-1.5">
                    <span>{isUser ? t("You") : t("Namma Yojana Sahayak")}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{msg.timestamp}</span>
                    {msg.isTranslated && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{t("English Summary")}</span>
                      </>
                    )}
                  </div>

                  <div
                    className={`max-w-[760px] px-4 py-3.5 rounded-lg leading-relaxed text-[15px] sm:text-base whitespace-pre-wrap ${
                      isUser
                        ? "bg-surface-muted text-ink border border-line"
                        : "bg-canvas text-ink"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {!isUser && (
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => void playSpeech(msg.id, msg.text, msg.language)}
                        disabled={isLoadingAudio}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {isLoadingAudio ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        ) : isPlaying ? (
                          <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {isLoadingAudio
                            ? t("Preparing audio...")
                            : isPlaying
                              ? t("Stop audio")
                              : t("Listen aloud")}
                        </span>
                      </button>

                      {isPlaying && (
                        <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                          {[0, 0.15, 0.3, 0.1, 0.25].map((delay, idx) => (
                            <span
                              key={idx}
                              className="w-0.5 h-full bg-accent rounded-full voice-bar"
                              style={{ animationDelay: `${delay}s` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {(isTranscribing || isSending) && (
              <div className="flex items-center gap-2.5 text-sm text-ink-muted py-2">
                <Loader2 className="w-4 h-4 animate-spin text-accent" aria-hidden="true" />
                <span>
                  {isTranscribing
                    ? t("Listening to your speech...")
                    : t("Finding the clearest answer for you...")}
                </span>
              </div>
            )}

            <div ref={transcriptEndRef} />
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mx-5 sm:mx-8 mb-4 px-4 py-2.5 bg-accent-soft text-accent text-sm rounded-md flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t(errorMsg)}</span>
            </div>
          )}

          {/* Voice + Text Composer */}
          <div className="px-4 sm:px-6 py-4 bg-surface-muted border-t border-line">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(inputText);
              }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <button
                ref={micButtonRef}
                type="button"
                onClick={() => void toggleRecording()}
                disabled={isTranscribing || isSending}
                aria-label={isRecording ? "Stop recording" : "Speak your question"}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 ${
                  isRecording
                    ? "bg-ink text-white"
                    : "bg-accent hover:bg-accent-hover text-white"
                }`}
              >
                {isRecording ? (
                  <>
                    <MicOff className="w-4 h-4" aria-hidden="true" />
                    <span>{t("Stop & Ask")}</span>
                    <span className="flex items-end gap-0.5 h-3.5 ml-1" aria-hidden="true">
                      {[0, 0.2, 0.1].map((d, i) => (
                        <span
                          key={i}
                          className="w-0.5 h-full bg-white rounded-full voice-bar"
                          style={{ animationDelay: `${d}s` }}
                        />
                      ))}
                    </span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>{language === "kn-IN" ? "ಮಾತನಾಡಿ" : t("Speak")}</span>
                  </>
                )}
              </button>

              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isRecording || isTranscribing || isSending}
                placeholder={
                  isRecording
                    ? t("Listening... tap Stop & Ask when finished")
                    : `${currentLangObj.micPrompt}`
                }
                className="flex-1 bg-surface border border-line-strong rounded-lg px-4 py-3 text-[15px] text-ink placeholder:text-ink-subtle focus:outline-none focus:border-accent"
              />

              <button
                type="submit"
                disabled={!inputText.trim() || isSending || isRecording || isTranscribing}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-ink hover:bg-ink/90 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{t("Ask")}</span>
              </button>
            </form>

            {/* Sample Prompts */}
            <div className="mt-4 pt-3 border-t border-line flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
              <span className="text-ink-subtle font-medium shrink-0">{t("Try asking")}:</span>
              {currentLangObj.sampleQuestions.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isSending || isRecording || isTranscribing}
                  onClick={() => void sendMessage(q)}
                  className="text-left text-ink-muted hover:text-accent underline decoration-line-strong underline-offset-4 hover:decoration-accent transition-colors cursor-pointer disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-ink-subtle mt-3">
          {t("Guidance is generated for awareness only. Always verify final eligibility and deadlines on official portals")} (
          <a href="https://sevasindhugs.karnataka.gov.in" target="_blank" rel="noreferrer" className="underline hover:text-ink">
            sevasindhugs.karnataka.gov.in
          </a>
          ) · {t("Guarantee Helpline")} <span className="font-mono tabular-nums">1902</span>. {t("Do not share Aadhaar numbers or bank PINs.")}
        </p>
      </div>
    </section>
  );
}
