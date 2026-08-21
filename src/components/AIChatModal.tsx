import React, { useState, useEffect, useRef } from "react";
import { X, Send, Sparkles, Bot, User, RefreshCw, Copy, Check, Leaf, Zap, HelpCircle, ArrowRight } from "lucide-react";
import { ChatMessage } from "../types";

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export const AIChatModal: React.FC<AIChatModalProps> = ({
  isOpen,
  onClose,
  initialPrompt,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-msg",
      role: "model",
      content: `Halo! Saya **EcoAdvisor AI** dari EcoVolt Indonesia 🌿

Saya siap membantu Anda:
• Menganalisis potensi penghematan tagihan listrik PLN
• Memberikan rekomendasi perangkat Green Tech (LED, Smart Plug, AC Inverter)
• Menghitung estimasi ROI & kapasitas Solar Panel (PLTS Atap) untuk rumah Anda
• Tips praktis memangkas pemborosan energi tanpa ribet.

Ada yang bisa saya bantu analisa hari ini?`,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
      suggestedActions: [
        "Tips hemat listrik AC rumah",
        "Berapa biaya pasang Solar Panel?",
        "Cara hilangkan 'vampir listrik'",
        "Rekomendasi paket smart home hemat daya",
      ],
    },
  ]);

  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
        scrollToBottom();
      }, 100);
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Handle initial custom prompt if passed from calculator or product
  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleSendMessage(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            content: m.content,
          })),
        }),
      });

      const data = await response.json();
      const botReply = data.reply || data.fallbackReply || "Mohon maaf, terjadi kendala koneksi. Coba lagi dalam beberapa saat.";

      setMessages((prev) => [
        ...prev,
        {
          id: "bot-" + Date.now(),
          role: "model",
          content: botReply,
          timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
          suggestedActions: [
            "Hitung estimasi penghematan bulanan",
            "Berapa lama balik modal investasi ini?",
            "Rekomendasi spesifikasi produk EcoVolt",
          ],
        },
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: "bot-err-" + Date.now(),
          role: "model",
          content: "Koneksi konsultasi sedang padat. Sebagai langkah cepat: Anda dapat memprioritaskan penyetelan suhu AC pada 24°C dan mengganti bohlam konvensional ke bohlam Smart LED 9W.",
          timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome-msg-" + Date.now(),
        role: "model",
        content: "Percakapan telah direset. Silakan tanyakan hal seputar efisiensi energi atau perhitungan PLTS Atap!",
        timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }),
        suggestedActions: [
          "Tips hemat listrik AC rumah",
          "Berapa biaya pasang Solar Panel?",
          "Cara hilangkan 'vampir listrik'",
        ],
      },
    ]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="bg-[#050F05] rounded-3xl shadow-2xl border border-white/15 w-full max-w-2xl h-[90vh] max-h-[680px] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 text-[#F8FAF3]">
        
        {/* Modal Header */}
        <div className="bg-black/70 border-b border-white/10 p-4 sm:p-5 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-[#4ADE80] flex items-center justify-center text-black font-bold shadow-md">
                <Bot className="w-6 h-6 text-black" />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#4ADE80] border-2 border-black animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base tracking-tight text-white">EcoAdvisor AI</h3>
                <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-[#FACC15] text-black uppercase tracking-wider">
                  Konsultasi Gratis
                </span>
              </div>
              <p className="text-xs text-[#4ADE80] flex items-center gap-1 font-medium">
                <span>Gemini AI Engine</span> • <span>Konsultan Efisiensi Energi</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleResetChat}
              title="Reset Percakapan"
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              id="btn-close-ai-modal"
              title="Tutup Konsultasi"
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Chat Messages Body */}
        <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-[#050F05]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div className="flex items-start gap-2.5 max-w-[85%] sm:max-w-[80%]">
                {msg.role === "model" && (
                  <div className="w-7 h-7 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#4ADE80] text-xs shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4 text-[#FACC15]" />
                  </div>
                )}

                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                    msg.role === "user"
                      ? "bg-[#4ADE80] text-black font-semibold rounded-tr-none"
                      : "bg-black/60 text-[#F8FAF3] border border-white/10 rounded-tl-none"
                  }`}
                >
                  <div className="whitespace-pre-wrap">{msg.content}</div>

                  <div className="mt-2 flex items-center justify-between gap-4 text-[10px] opacity-70">
                    <span>{msg.timestamp}</span>
                    {msg.role === "model" && (
                      <button
                        onClick={() => handleCopy(msg.id, msg.content)}
                        className="hover:underline flex items-center gap-1"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-[#4ADE80]" />
                            <span>Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white text-xs shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>

              {/* Action Chips for Assistant responses */}
              {msg.role === "model" && msg.suggestedActions && (
                <div className="mt-2.5 pl-9 flex flex-wrap gap-1.5">
                  {msg.suggestedActions.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(action)}
                      className="text-[11px] font-bold text-[#4ADE80] bg-white/5 hover:bg-white/10 border border-white/10 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
                    >
                      <span>{action}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex items-start gap-2.5 max-w-[80%]">
              <div className="w-7 h-7 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs shrink-0">
                <Sparkles className="w-4 h-4 text-[#FACC15] animate-spin" />
              </div>
              <div className="p-3.5 rounded-2xl bg-black/60 border border-white/10 text-white/70 text-xs flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] animate-bounce [animation-delay:0.4s]" />
                </span>
                <span>EcoAdvisor sedang menyusun analisis hemat energi...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-black/70 border-t border-white/10 shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              placeholder="Ketik pertanyaan efisiensi energi atau tagihan listrik Anda..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              disabled={isLoading}
              className="flex-1 px-4 py-3 text-xs sm:text-sm rounded-xl border border-white/15 focus:outline-none focus:border-[#4ADE80] bg-white/5 text-white placeholder-white/40"
            />
            <button
              type="submit"
              disabled={!inputMessage.trim() || isLoading}
              id="btn-send-chat"
              className="px-4 sm:px-5 py-3 rounded-xl bg-[#4ADE80] hover:bg-green-300 disabled:opacity-50 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(74,222,128,0.25)] transition-all"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Kirim</span>
            </button>
          </form>
          <p className="text-[10px] text-white/40 text-center mt-2">
            EcoAdvisor memberikan estimasi kalkulasi berbasis tarif dasar listrik PLN & standar efisiensi energi SNI.
          </p>
        </div>

      </div>

    </div>
  );
};
