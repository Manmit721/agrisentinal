import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, Trash2, Sprout, ShieldAlert, ArrowRight, BookOpen, Lightbulb, User } from "lucide-react";
import { ChatMessage } from "../types";

interface AssistantPageProps {
  chatHistory: ChatMessage[];
  onAddMessage: (msg: ChatMessage) => void;
  onClearChat: () => void;
}

export default function AssistantPage({
  chatHistory,
  onAddMessage,
  onClearChat
}: AssistantPageProps) {
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const quickQuestions = [
    "Which crop should I grow?",
    "Why is my crop yield low?",
    "Which fertilizer should I use?",
    "What precautions should I take before rainfall?"
  ];

  const suggestedTips = [
    { title: "NPK Balancing", desc: "Optimal Nitrogen-Phosphorus-Potassium ratio for Wheat is usually 120:60:40 kg/ha." },
    { title: "pH Optimization", desc: "Most crops thrive in a neutral pH window between 6.0 and 7.2. Use lime to neutralize acidic fields." },
    { title: "Rust Management", desc: "Wheat brown rust is highly active when damp. Spray fungicide at the first sight of yellow spots." }
  ];

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // 1. Append user message
    const userMsg: ChatMessage = {
      id: "msg-" + Date.now() + "-user",
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    onAddMessage(userMsg);
    setUserInput("");
    setLoading(true);

    // Prepare full history for context
    const fullHistoryContext = chatHistory.map(m => ({
      role: m.sender === "user" ? "user" : "model",
      text: m.text
    }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: fullHistoryContext
        })
      });

      if (!response.ok) {
        throw new Error("Chat response failed");
      }

      const data = await response.json();
      const botMsg: ChatMessage = {
        id: "msg-" + Date.now() + "-bot",
        sender: "bot",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onAddMessage(botMsg);
    } catch (err) {
      console.error("Chat error:", err);
      // Simulated response if anything goes wrong
      const fallbackMsg: ChatMessage = {
        id: "msg-" + Date.now() + "-bot",
        sender: "bot",
        text: "🌾 **AgriBot (Offline/Fallback Mode)**:\n\nThank you for asking! For optimal agronomic outcomes, make sure your soil pH is balanced around 6.5. For specialized advice, ensure NPK nutrients match regional benchmarks. Let me know what specific crop you are growing!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      onAddMessage(fallbackMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(userInput);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 min-h-screen transition-colors duration-300 relative z-10">
      
      {/* Page header */}
      <div className="mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl flex items-center gap-3">
            <Sprout className="h-8 w-8 text-emerald-600 animate-spin" />
            <span>AgriBot <span className="text-emerald-600 dark:text-emerald-400">AI Assistant</span></span>
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Ask AgriBot anything regarding soil chemistry, crop selection, diagnostics, fertilizer dosages, or organic protocols.
          </p>
        </div>
        
        {chatHistory.length > 0 && (
          <button
            onClick={onClearChat}
            id="btn-clear-chat"
            className="flex items-center space-x-1 px-3 py-1.5 border border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-950/40 dark:hover:bg-rose-950/20 rounded-lg text-xs font-bold transition-all"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Hand: Agri Sentinel Help Tips (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Quick Questions Board */}
          <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              <span>Tap to Ask AgriBot</span>
            </h3>
            <div className="space-y-2.5">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(q)}
                  id={`quick-question-${idx}`}
                  className="w-full text-left text-xs font-semibold p-3 border border-white/40 hover:border-emerald-250 bg-white/20 hover:bg-emerald-500/10 dark:border-white/5 rounded-xl transition-all flex items-center justify-between text-slate-700 dark:text-slate-300 dark:hover:bg-slate-800/40 cursor-pointer"
                >
                  <span className="leading-snug">{q}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-emerald-600 shrink-0 ml-1.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Agri Facts */}
          <div className="rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 p-6 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-4 flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span>Smart Farming Knowledge</span>
            </h3>
            <div className="space-y-4">
              {suggestedTips.map((tip, idx) => (
                <div key={idx} className="text-xs">
                  <h4 className="font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                    <span>{tip.title}</span>
                  </h4>
                  <p className="mt-1 text-slate-500 dark:text-slate-400 leading-relaxed pl-3 font-semibold">
                    {tip.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Hand: Active Chat Interface (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col h-[600px] rounded-[28px] border border-white/50 bg-white/40 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/40 shadow-sm overflow-hidden">
          
          {/* Chat Logs Window */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4" id="chat-messages-container">
            {chatHistory.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="rounded-full bg-emerald-500/10 p-4 mb-4">
                  <Sparkles className="h-8 w-8 text-emerald-600 dark:text-emerald-400 animate-pulse" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Meet AgriBot AI</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm leading-relaxed">
                  AgriBot is a specialized agricultural intelligence model. Tap a question on the left or type your custom farming questions to begin.
                </p>
              </div>
            ) : (
              chatHistory.map((msg) => {
                const isUser = msg.sender === "user";
                return (
                  <div 
                    key={msg.id} 
                    className={`flex items-start gap-3.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                  >
                    {/* Icon */}
                    <div className={`rounded-xl p-2 shrink-0 ${
                      isUser 
                        ? "bg-emerald-600 text-white" 
                        : "bg-white/50 text-slate-700 border border-white/50 dark:bg-slate-850 dark:text-emerald-400 dark:border-white/5"
                    }`}>
                      {isUser ? <User className="h-4.5 w-4.5" /> : <Sprout className="h-4.5 w-4.5" />}
                    </div>

                    {/* Content */}
                    <div className={`max-w-[75%] rounded-2xl p-4 shadow-sm text-xs leading-relaxed ${
                      isUser 
                        ? "bg-emerald-600/90 text-white rounded-tr-none shadow-sm" 
                        : "bg-white/40 text-slate-800 dark:bg-slate-950/40 dark:text-slate-200 border border-white/40 dark:border-white/5 rounded-tl-none backdrop-blur-sm font-semibold"
                    }`}>
                      {/* Very simple custom markdown/formatting helper */}
                      <div className="whitespace-pre-wrap">
                        {msg.text.split("\n").map((line, lineIdx) => {
                          // Handle bold elements e.g. **text**
                          const regex = /\*\*(.*?)\*\*/g;
                          let parts = [];
                          let lastIndex = 0;
                          let match;
                          while ((match = regex.exec(line)) !== null) {
                            if (match.index > lastIndex) {
                              parts.push(line.substring(lastIndex, match.index));
                            }
                            parts.push(<strong key={match.index} className="font-extrabold text-emerald-700 dark:text-emerald-400">{match[1]}</strong>);
                            lastIndex = regex.lastIndex;
                          }
                          if (lastIndex < line.length) {
                            parts.push(line.substring(lastIndex));
                          }
                          return (
                            <p key={lineIdx} className={lineIdx > 0 ? "mt-1.5" : ""}>
                              {parts.length > 0 ? parts : line}
                            </p>
                          );
                        })}
                      </div>
                      <span className={`block text-[9px] mt-2 text-right ${isUser ? "text-emerald-100" : "text-slate-400"}`}>
                        {msg.timestamp}
                      </span>
                    </div>
                  </div>
                );
              })
            )}

            {loading && (
              <div className="flex items-start gap-3.5">
                <div className="rounded-xl p-2 shrink-0 bg-white/50 text-slate-700 border border-white/50 dark:bg-slate-850 dark:text-emerald-400 dark:border-white/5">
                  <Sprout className="h-4.5 w-4.5 animate-spin" />
                </div>
                <div className="bg-white/40 text-slate-550 rounded-2xl rounded-tl-none p-4 shadow-sm text-xs border border-white/40 dark:bg-slate-950/40 dark:border-white/5 flex items-center gap-2">
                  <span className="flex space-x-1">
                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="h-2 w-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </span>
                  <span className="font-semibold text-slate-400">AgriBot is studying soil metrics...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form Input Tray */}
          <form onSubmit={handleFormSubmit} className="p-4 border-t border-white/40 dark:border-white/10 bg-white/20 dark:bg-slate-950/20 backdrop-blur-md flex gap-3">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask AgriBot (e.g. 'How can I fix a high soil pH value?')..."
              className="flex-1 rounded-xl border border-white/50 bg-white/40 px-4 py-3 text-sm font-semibold text-slate-800 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-white/5 dark:bg-slate-950/40 dark:text-slate-100 transition-all"
              disabled={loading}
              id="chat-input-field"
            />
            <button
              type="submit"
              disabled={!userInput.trim() || loading}
              id="chat-btn-submit"
              className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow hover:bg-emerald-500 disabled:opacity-50 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <span>Send</span>
              <Send className="h-4 w-4" />
            </button>
          </form>

        </div>

      </div>

    </div>
  );
}
