import React, { useEffect, useRef, useState } from "react";
import { RotateCcw, Send } from "lucide-react";
import type { ChatMessage, GeneratedCareerPlan, StudentProfile } from "../types/career";

interface ChatbotViewProps {
  profile: StudentProfile;
  plan: GeneratedCareerPlan;
  messages: ChatMessage[];
  isSending: boolean;
  onSendMessage: (message: string) => void;
  onResetChat: () => void;
}

const STARTER_PROMPTS = [
  "Which career is best for me?",
  "What skills should I learn?",
  "How can I get my first IT job?",
  "Which projects should I build?",
  "How do I prepare for interviews?",
  "How can I improve my resume?",
];

export const ChatbotView: React.FC<ChatbotViewProps> = ({
  profile,
  plan,
  messages,
  isSending,
  onSendMessage,
  onResetChat,
}) => {
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const activeCareer =
    plan.recommendations.find((r) => r.id === plan.selectedCareerId) || plan.recommendations[0];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isSending) return;
    onSendMessage(trimmed);
    setInput("");
  };

  return (
    <div className="flex h-[calc(100vh-8.5rem)] min-h-[540px] flex-col rounded-xl border border-slate-200 bg-white">
      {/* Chat Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-lg font-bold text-slate-900">AI Career Advisor</h1>
          <p className="text-xs text-slate-500">
            Context loaded: {profile.name} · {profile.currentQualification} · Target:{" "}
            {activeCareer.title}
          </p>
        </div>

        <button
          type="button"
          onClick={onResetChat}
          className="inline-flex items-center gap-1.5 self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap sm:self-auto"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>New Conversation</span>
        </button>
      </div>

      {/* Starter Prompt Bar */}
      <div className="border-b border-slate-100 bg-slate-50 px-6 py-3">
        <p className="mb-2 text-xs font-medium text-slate-500">Suggested questions:</p>
        <div className="flex flex-wrap gap-2">
          {STARTER_PROMPTS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={isSending}
              onClick={() => onSendMessage(q)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-800 disabled:opacity-50 whitespace-nowrap"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
        {messages.map((msg) => {
          const isUser = msg.role === "user";
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-2xl rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  isUser
                    ? "bg-blue-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-800"
                }`}
              >
                {msg.content}
              </div>
              <div className="mt-1 flex items-center gap-2 px-1 text-[11px] text-slate-400">
                <span>{isUser ? profile.name : "CareerOS Advisor"}</span>
                {msg.responseMode === "demo-fallback" && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-amber-700">
                      Demo Response (Rule-Based Fallback{msg.fallbackReason ? `: ${msg.fallbackReason}` : ""})
                    </span>
                  </>
                )}
                {msg.responseMode === "gemini" && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-emerald-700">Live Gemini AI</span>
                  </>
                )}
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex items-start">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
              Analyzing your profile and preparing tailored advice...
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-3 border-t border-slate-200 bg-white px-6 py-4"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about streams, skills, projects, internships, or resume review..."
          className="flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || isSending}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-50 whitespace-nowrap"
        >
          <span>Send</span>
          <Send className="h-4 w-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
};
