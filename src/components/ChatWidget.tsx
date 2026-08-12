import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  X,
  RefreshCw,
  Phone,
  Calendar,
  Sparkles,
  Volume2,
  VolumeX,
  Copy,
  Check,
  AlertCircle,
  Clock,
  MapPin,
  ExternalLink,
  ChevronDown,
  Info
} from 'lucide-react';
import { MascotAvatar } from './MascotAvatar';
import { CLINICS, FAQ_KNOWLEDGE_BASE, getKnowledgeBaseAnswer } from '../data/knowledgeBase';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  source?: 'gemini' | 'kb_fallback';
}

interface ChatWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({ isOpen, onClose, initialPrompt }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      role: 'model',
      text: "Hello! I'm Pawsy, your 24/7 AI clinic assistant for Park Ridge Animal Hospital and Browns Plains Vet Surgery. How can I help you and your pet today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Handle auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, messages]);

  // Handle initialPrompt if provided
  useEffect(() => {
    if (initialPrompt && isOpen) {
      handleSend(initialPrompt);
    }
  }, [initialPrompt, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || isLoading) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: messageText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      // Build conversation history for API
      const historyPayload = [...messages, userMessage].map(m => ({
        role: m.role,
        text: m.text
      }));

      let replyText = "";
      let replySource: 'gemini' | 'kb_fallback' = "gemini";

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: historyPayload })
        });

        if (response.ok) {
          const data = await response.json();
          if (data && data.reply) {
            replyText = data.reply;
            replySource = data.source || "gemini";
          }
        }
      } catch (e) {
        console.warn("API route not available, using client Knowledge Base engine:", e);
      }

      // If API route failed or wasn't available (e.g. GitHub Pages static export)
      if (!replyText) {
        replyText = getKnowledgeBaseAnswer(messageText);
        replySource = "kb_fallback";
      }

      const aiMessage: Message = {
        id: `pawsy-${Date.now()}`,
        role: 'model',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: replySource
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      console.error("Chat API error:", err);
      const fallbackMessage: Message = {
        id: `fallback-${Date.now()}`,
        role: 'model',
        text: getKnowledgeBaseAnswer(messageText),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        source: 'kb_fallback'
      };
      setMessages(prev => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'model',
        text: "Chat cleared! I'm Pawsy, ready to answer questions about Park Ridge Animal Hospital and Browns Plains Vet Surgery. What would you like to know?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
        return;
      }
      const cleanText = text.replace(/https?:\/\/[^\s]+/g, 'our online booking link').replace(/[#*_]/g, '');
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.rate = 1.0;
      utterance.pitch = 1.05;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Helper to render links and CTA buttons inside messages
  const renderMessageContent = (text: string) => {
    // Strip all asterisks (** and *), hyphens (-), and bullets (•)
    const cleanedRawText = text
      .replace(/\*\*/g, '')
      .replace(/\*/g, '')
      .replace(/^[ \t]*[-•]\s*/gm, '')
      .replace(/\s*[-•]\s+/g, ' ')
      .replace(/\s+-\s+/g, ' ');

    const paragraphs = cleanedRawText.split('\n').filter(p => p.trim().length > 0);

    return (
      <div className="space-y-2">
        {paragraphs.map((paragraph, pIdx) => {
          // Check for URLs
          const urlRegex = /(https?:\/\/[^\s]+)/g;
          const parts = paragraph.split(urlRegex);

          return (
            <p key={pIdx} className="leading-relaxed">
              {parts.map((part, i) => {
                if (part.match(urlRegex)) {
                  const isParkRidge = part.includes('park-ridge');
                  return (
                    <a
                      key={i}
                      href={part}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-teal-700 hover:text-teal-900 underline bg-teal-50 px-2 py-0.5 rounded border border-teal-200 my-0.5 mx-0.5 text-xs transition-all hover:bg-teal-100"
                    >
                      <Calendar className="w-3 h-3 text-amber-600" />
                      Book {isParkRidge ? 'Park Ridge' : 'Browns Plains'} Online
                      <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                    </a>
                  );
                }
                return part;
              })}
            </p>
          );
        })}

        {/* Dynamic Action Buttons if phones/booking mentioned */}
        <div className="pt-2 flex flex-wrap gap-2 border-t border-slate-200/60 mt-2">
          {text.includes('(07) 3800 1378') && (
            <a
              href={CLINICS.parkRidge.phoneFormatted}
              className="inline-flex items-center gap-1 bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs px-2.5 py-1 rounded-md transition-colors shadow-xs"
            >
              <Phone className="w-3 h-3" /> Call Park Ridge: (07) 3800 1378
            </a>
          )}
          {text.includes('(07) 3800 0369') && (
            <a
              href={CLINICS.brownsPlains.phoneFormatted}
              className="inline-flex items-center gap-1 bg-slate-700 hover:bg-slate-800 text-white font-semibold text-xs px-2.5 py-1 rounded-md transition-colors shadow-xs"
            >
              <Phone className="w-3 h-3" /> Call Browns Plains: (07) 3800 0369
            </a>
          )}
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      
      {/* Container Drawer / Modal Panel */}
      <div className="bg-white rounded-2xl shadow-2xl border border-teal-100 w-full max-w-3xl h-[92vh] sm:h-[85vh] flex flex-col overflow-hidden relative">

        {/* Chatbot Panel Header */}
        <div className="bg-gradient-to-r from-teal-800 via-teal-750 to-slate-900 text-white px-4 sm:px-6 py-3.5 flex items-center justify-between border-b border-teal-700/50 shadow-md">
          <div className="flex items-center gap-3">
            <MascotAvatar size="md" className="border-2 border-teal-300 shadow-sm" />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-lg text-white tracking-wide">Pawsy AI</h3>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Online 24/7
                </span>
              </div>
              <p className="text-xs text-teal-100/90 font-medium">
                Park Ridge Animal Hospital & Browns Plains Vet Surgery
              </p>
            </div>
          </div>

          {/* Action Header Icons */}
          <div className="flex items-center gap-2">
            <button
              onClick={clearChat}
              className="p-1.5 text-teal-200 hover:text-white hover:bg-teal-700/50 rounded-lg transition-colors cursor-pointer"
              title="Reset Conversation"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-teal-200 hover:text-white hover:bg-red-600/80 rounded-lg transition-colors cursor-pointer"
              title="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Secondary Info Bar */}
        <div className="bg-teal-50 border-b border-teal-100 px-4 py-2 flex flex-wrap items-center justify-between text-xs text-teal-900">
          <div className="flex items-center gap-2 font-medium">
            <Info className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>Answers strictly from clinic Knowledge Base | Driving to phone and online booking</span>
          </div>
          <div className="hidden sm:flex items-center gap-3 font-semibold text-[11px] text-teal-800">
            <span>Park Ridge: (07) 3800 1378</span>
            <span className="opacity-40">|</span>
            <span>Browns Plains: (07) 3800 0369</span>
          </div>
        </div>

        {/* Message Feed Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'model' && (
                <MascotAvatar size="sm" className="mt-1 shadow-xs border border-teal-200 shrink-0" />
              )}

              <div className={`max-w-[88%] sm:max-w-[80%] rounded-2xl p-4 shadow-xs text-xs sm:text-sm ${
                msg.role === 'user'
                  ? 'bg-teal-700 text-white rounded-tr-xs font-medium'
                  : 'bg-white text-slate-800 border border-slate-200 rounded-tl-xs'
              }`}>
                {/* Role Label & Timestamp */}
                <div className="flex items-center justify-between gap-3 text-[10px] mb-1.5 opacity-75 border-b border-current/10 pb-1">
                  <span className="font-bold uppercase tracking-wider">
                    {msg.role === 'user' ? 'You' : 'Pawsy Assistant'}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>

                {/* Message Content */}
                {msg.role === 'user' ? (
                  <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                ) : (
                  renderMessageContent(msg.text)
                )}

                {/* AI Response Tools Footer */}
                {msg.role === 'model' && (
                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="text-[10px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded font-medium">
                      Official Vet Data
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="hover:text-teal-700 flex items-center gap-1 cursor-pointer transition-colors"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                      </button>

                      <button
                        onClick={() => speakText(msg.text)}
                        className="hover:text-teal-700 flex items-center gap-1 cursor-pointer transition-colors"
                        title="Listen to response"
                      >
                        {isSpeaking ? <VolumeX className="w-3 h-3 text-amber-600" /> : <Volume2 className="w-3 h-3" />}
                        <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Loading Thinking Indicator */}
          {isLoading && (
            <div className="flex gap-3 items-center">
              <MascotAvatar size="sm" className="border border-teal-200 animate-bounce" />
              <div className="bg-white border border-slate-200 rounded-2xl p-3 shadow-xs text-xs text-slate-500 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-teal-600 animate-ping"></span>
                <span className="font-medium text-teal-800">Pawsy is checking clinic records...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Questions Bar */}
        <div className="bg-white border-t border-slate-200 px-4 py-2.5 overflow-x-auto">
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-500" /> Suggested Questions:
          </p>
          <div className="flex items-center gap-2 min-w-max pb-1">
            {[
              "What are Park Ridge opening hours?",
              "What are Browns Plains opening hours?",
              "How do I book an appointment?",
              "Hydrobath pricing & times?",
              "Do you offer house calls?",
              "What vaccinations do you provide?",
              "Do you offer free dental checks?"
            ].map((promptText, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(promptText)}
                disabled={isLoading}
                className="text-xs bg-slate-100 hover:bg-teal-50 hover:text-teal-800 hover:border-teal-300 text-slate-700 border border-slate-200 px-3 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap font-medium disabled:opacity-50"
              >
                {promptText}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask Pawsy about opening hours, consultations, services, bookings..."
              disabled={isLoading}
              className="flex-1 bg-slate-50 border border-slate-300 focus:border-teal-600 focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 transition-all shadow-inner"
            />

            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              className="bg-teal-600 hover:bg-teal-700 active:bg-teal-800 disabled:bg-slate-300 text-white p-3 rounded-xl shadow-md transition-all cursor-pointer shrink-0 disabled:cursor-not-allowed"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[10px] text-center text-slate-400 mt-2">
            Pawsy provides general clinic details & booking guidance. For medical emergencies or direct diagnoses, call Park Ridge <a href={CLINICS.parkRidge.phoneFormatted} className="underline font-bold text-teal-700">(07) 3800 1378</a> or Browns Plains <a href={CLINICS.brownsPlains.phoneFormatted} className="underline font-bold text-teal-700">(07) 3800 0369</a>.
          </p>
        </div>

      </div>
    </div>
  );
};
