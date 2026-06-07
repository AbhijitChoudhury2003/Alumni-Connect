"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import { useSession } from "next-auth/react";

export default function AssistantPage() {
  const { data: session } = useSession();
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your AI Career Assistant. I can help you with career advice, resume reviews, mock interviews, and networking tips. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get response");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, data]);
    } catch (err) {
      console.error(err);
      setError("Sorry, I encountered an error processing your request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] max-h-[800px] bg-surface-container-lowest rounded-2xl border border-outline-variant/30 shadow-sm overflow-hidden relative">
      {/* Header */}
      <div className="bg-primary text-on-primary p-4 md:p-6 flex items-center gap-4 shrink-0">
        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
          <Bot size={28} className="text-white" />
        </div>
        <div>
          <h2 className="text-title-md font-title-md font-semibold flex items-center gap-2">
            AI Career Assistant
            <Sparkles size={16} className="text-tertiary-container" />
          </h2>
          <p className="text-label-md font-label-md opacity-90 mt-0.5">Powered by Google Gemini 2.5 Flash</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-[#fcfcfd]" style={{ backgroundImage: "radial-gradient(#e1e3e4 1px, transparent 1px)", backgroundSize: "24px 24px" }}>
        <div className="space-y-6">
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";
            return (
              <div key={index} className={`flex gap-4 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm border border-outline-variant/20 ${isUser ? 'bg-secondary-container text-on-secondary-container' : 'bg-primary text-on-primary'}`}>
                  {isUser ? <User size={16} /> : <Bot size={16} />}
                </div>
                
                {/* Message Bubble */}
                <div className={`max-w-[85%] md:max-w-[75%] p-4 rounded-2xl shadow-sm ${
                  isUser 
                    ? 'bg-primary text-on-primary rounded-tr-sm' 
                    : 'bg-surface border border-outline-variant/30 text-on-surface rounded-tl-sm'
                }`}>
                  <p className="text-body-md font-body-md whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                </div>
              </div>
            );
          })}
          
          {isLoading && (
            <div className="flex gap-4 flex-row">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm border border-outline-variant/20 bg-primary text-on-primary">
                <Bot size={16} />
              </div>
              <div className="max-w-[85%] md:max-w-[75%] p-4 rounded-2xl shadow-sm bg-surface border border-outline-variant/30 text-on-surface rounded-tl-sm flex items-center gap-3">
                <Loader2 size={18} className="animate-spin text-primary" />
                <p className="text-body-md font-body-md text-on-surface-variant">Thinking...</p>
              </div>
            </div>
          )}

          {error && (
            <div className="flex gap-4 flex-row justify-center">
              <div className="bg-error-container text-on-error-container text-label-md font-label-md px-4 py-2 rounded-lg flex items-center gap-2">
                <AlertCircle size={16} />
                {error}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-6 bg-surface border-t border-outline-variant/30 shrink-0">
        <form onSubmit={handleSubmit} className="flex gap-3 max-w-4xl mx-auto">
          <div className="flex-1 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for resume feedback, interview prep, or career advice..."
              className="w-full bg-surface-container-lowest border border-outline-variant rounded-full py-3 pl-6 pr-12 text-body-md font-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="w-12 h-12 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-primary/90 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
          >
            <Send size={20} className={input.trim() && !isLoading ? 'translate-x-0.5' : ''} />
          </button>
        </form>
        <p className="text-center text-[11px] text-on-surface-variant mt-3">
          AI Assistant can make mistakes. Consider verifying important information.
        </p>
      </div>
    </div>
  );
}
