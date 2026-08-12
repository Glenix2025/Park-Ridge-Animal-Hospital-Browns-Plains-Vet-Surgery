import React, { useState } from 'react';
import { X } from 'lucide-react';
import { MascotAvatar } from './MascotAvatar';

interface ChatLauncherProps {
  onOpenChat: () => void;
  isOpen: boolean;
}

export const ChatLauncher: React.FC<ChatLauncherProps> = ({ onOpenChat, isOpen }) => {
  const [speechBubbleVisible, setSpeechBubbleVisible] = useState(true);

  if (isOpen) {
    return null; // Hide launcher when the full chatbot drawer/panel is expanded
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end select-none group">
      
      {/* Side-by-Side Container for Speech Bubble + Avatar */}
      <div className="flex items-center gap-3 relative">

        {/* Speech Bubble (Left Element) */}
        {speechBubbleVisible && (
          <div className="relative bg-stone-800 text-white text-xs sm:text-sm font-medium px-4 py-3 rounded-2xl shadow-xl border border-stone-700 max-w-[210px] sm:max-w-[230px] animate-fade-in">
            {/* Small White X Close Icon Top Left */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSpeechBubbleVisible(false);
              }}
              className="absolute -top-1.5 -left-1.5 bg-stone-900 hover:bg-stone-950 text-white p-1 rounded-full border border-stone-600 shadow-sm cursor-pointer transition-transform hover:scale-110"
              title="Dismiss message"
              aria-label="Dismiss speech bubble"
            >
              <X className="w-3 h-3" />
            </button>

            {/* Exact Required Speech Bubble Text */}
            <p className="leading-snug pr-1 font-sans">
              Book online with me, or ask me a question, 24/7.
            </p>

            {/* Pointed Tail connecting speech bubble right edge to avatar circle */}
            <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-l-[9px] border-l-stone-800" />
          </div>
        )}

        {/* Circular Avatar Bubble (Right Element) */}
        <button
          onClick={onOpenChat}
          className="relative group/avatar cursor-pointer focus:outline-none focus:ring-4 focus:ring-teal-400/50 rounded-full transition-transform transform hover:scale-105 active:scale-95"
          aria-label="Open Pawsy AI Chat Assistant"
        >
          {/* Teal Bordered Avatar Container */}
          <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-full border-3 border-teal-500 bg-teal-50 p-0.5 shadow-xl flex items-center justify-center">
            <MascotAvatar size="xl" className="w-full h-full" />
          </div>

          {/* Pulse Indicator badge */}
          <span className="absolute top-0 right-0 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-white"></span>
          </span>
        </button>

      </div>

      {/* Real Clinic Address Directly Beneath Avatar Circle */}
      <div
        onClick={onOpenChat}
        className="mt-2 text-[11px] font-semibold text-slate-800 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-200 shadow-md max-w-[210px] text-center leading-tight cursor-pointer hover:border-teal-400 transition-colors"
      >
        3626 Mt Lindesay Highway, Park Ridge, QLD 4125
      </div>

    </div>
  );
};
