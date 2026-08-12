import React from 'react';
import { Phone, Calendar, MessageSquare, Clock, MapPin } from 'lucide-react';
import { CLINICS } from '../data/knowledgeBase';

interface HeaderProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenChat }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-teal-100 shadow-xs">
      {/* Top Emergency & Hours Notification Ribbon */}
      <div className="bg-teal-900 text-teal-50 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="inline-flex items-center gap-1 font-semibold bg-teal-800 px-2 py-0.5 rounded text-amber-300">
              <Clock className="w-3 h-3" /> 2 Locations in Logan West (~4km apart)
            </span>
            <span className="hidden md:inline text-teal-200">|</span>
            <span className="text-teal-100 font-medium">Park Ridge: Open Mon-Sun from 7am</span>
            <span className="hidden md:inline text-teal-200">|</span>
            <span className="text-teal-100 font-medium">Browns Plains: Open Mon-Sat from 8am</span>
          </div>

          <div className="flex items-center gap-3 text-xs font-medium">
            <a href="#locations" className="hover:text-amber-300 transition-colors flex items-center gap-1">
              <MapPin className="w-3 h-3" /> View Addresses
            </a>
            <span className="text-teal-600">|</span>
            <button
              onClick={() => onOpenChat("What should I do if my pet has an emergency?")}
              className="text-amber-300 hover:text-white font-semibold flex items-center gap-1 underline underline-offset-2 cursor-pointer"
            >
              Emergencies Priority Care
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

          {/* Logo & Tagline */}
          <div className="flex items-center gap-4">
            <a href="#" className="flex-shrink-0 group">
              <img
                src="https://parkridgevet.com.au/wp-content/uploads/2019/01/pr-bp-logos.png"
                alt="Park Ridge Animal Hospital & Browns Plains Vet Surgery"
                className="h-12 sm:h-14 md:h-16 w-auto object-contain transition-transform group-hover:scale-101"
                onError={(e) => {
                  // Fallback if image loading is delayed or restricted
                  const target = e.target as HTMLElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector('.logo-fallback')) {
                    const fallback = document.createElement('div');
                    fallback.className = 'logo-fallback flex flex-col font-bold text-teal-900 text-lg leading-tight';
                    fallback.innerHTML = `<span>PARK RIDGE ANIMAL HOSPITAL</span><span className="text-teal-700 text-sm">& BROWNS PLAINS VET SURGERY</span>`;
                    parent.appendChild(fallback);
                  }
                }}
              />
            </a>

            <div className="hidden sm:block border-l-2 border-teal-200 pl-4 py-1">
              <p className="text-xs sm:text-sm font-semibold text-teal-800 tracking-wide uppercase">
                "Friendly, expert and affordable veterinary care"
              </p>
              <p className="text-xs text-slate-500 font-medium">
                Serving Logan West families & pets for over 30 years
              </p>
            </div>
          </div>

          {/* Direct Contact Phone & Online Booking CTAs */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 sm:gap-4 border-t lg:border-t-0 pt-3 lg:pt-0 border-slate-100">

            {/* Park Ridge Phone */}
            <a
              href={CLINICS.parkRidge.phoneFormatted}
              className="flex items-center gap-2 bg-teal-50 hover:bg-teal-100/80 border border-teal-200 px-3 py-1.5 rounded-lg transition-all text-left group"
            >
              <div className="w-8 h-8 rounded-full bg-teal-700 text-white flex items-center justify-center shrink-0 group-hover:bg-teal-800 transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-teal-800">Park Ridge</p>
                <p className="text-xs font-bold text-slate-900 group-hover:text-teal-900">{CLINICS.parkRidge.phone}</p>
              </div>
            </a>

            {/* Browns Plains Phone */}
            <a
              href={CLINICS.brownsPlains.phoneFormatted}
              className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg transition-all text-left group"
            >
              <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center shrink-0 group-hover:bg-slate-800 transition-colors">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-slate-700">Browns Plains</p>
                <p className="text-xs font-bold text-slate-900 group-hover:text-teal-900">{CLINICS.brownsPlains.phone}</p>
              </div>
            </a>

            {/* Pawsy AI Assistant Launcher Button */}
            <button
              onClick={() => onOpenChat()}
              className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 active:bg-teal-800 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-amber-300 fill-amber-300/20" />
              <span>Ask Pawsy AI 24/7</span>
            </button>

            {/* Book Online Dropdown / Direct Link */}
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl shadow-xs transition-all"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </a>

          </div>

        </div>
      </div>
    </header>
  );
};
