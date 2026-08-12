import React from 'react';
import { Phone, MapPin, Calendar, Heart, ShieldAlert } from 'lucide-react';
import { CLINICS } from '../data/knowledgeBase';

interface FooterProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenChat }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">

          {/* Col 1: Brand & Tagline */}
          <div className="space-y-3">
            <div className="bg-white/95 p-2 rounded-xl inline-block max-w-[220px]">
              <img
                src="https://parkridgevet.com.au/wp-content/uploads/2019/01/pr-bp-logos.png"
                alt="Park Ridge & Browns Plains Vets Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="font-semibold text-teal-300 text-xs uppercase tracking-wide">
              "Friendly, expert and affordable veterinary care"
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              Serving the Logan West area for over 30 years with a team of 9 vets, 20 nurses/receptionists, and 250+ years combined industry experience.
            </p>
          </div>

          {/* Col 2: Park Ridge Animal Hospital */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-base text-teal-400 border-b border-slate-800 pb-1">
              Park Ridge Hospital
            </h4>
            <p className="text-xs text-slate-300 flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              3626 Mt Lindesay Highway, Park Ridge QLD 4125
            </p>
            <p className="text-xs font-semibold text-white flex items-center gap-1.5 pt-1">
              <Phone className="w-3.5 h-3.5 text-teal-400" />
              <a href={CLINICS.parkRidge.phoneFormatted} className="hover:text-amber-300">{CLINICS.parkRidge.phone}</a>
            </p>
            <a
              href={CLINICS.parkRidge.bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:underline pt-1 font-bold"
            >
              <Calendar className="w-3.5 h-3.5" /> Park Ridge Online Booking
            </a>
          </div>

          {/* Col 3: Browns Plains Vet Surgery */}
          <div className="space-y-2">
            <h4 className="font-bold text-white text-base text-teal-400 border-b border-slate-800 pb-1">
              Browns Plains Surgery
            </h4>
            <p className="text-xs text-slate-300 flex items-start gap-1.5">
              <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              Shop 5/3276 Mt Lindesay Hwy, Browns Plains QLD 4118
            </p>
            <p className="text-xs font-semibold text-white flex items-center gap-1.5 pt-1">
              <Phone className="w-3.5 h-3.5 text-teal-400" />
              <a href={CLINICS.brownsPlains.phoneFormatted} className="hover:text-amber-300">{CLINICS.brownsPlains.phone}</a>
            </p>
            <a
              href={CLINICS.brownsPlains.bookingLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:underline pt-1 font-bold"
            >
              <Calendar className="w-3.5 h-3.5" /> Browns Plains Online Booking
            </a>
          </div>

          {/* Col 4: Pawsy AI Assistant & Emergency Policy */}
          <div className="space-y-3 bg-slate-800/60 p-4 rounded-2xl border border-slate-700">
            <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
              <span>🐾 Pawsy AI Assistant</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Have questions about consultations, hours, or hydrobaths? Chat with Pawsy 24/7 or launch a topic anytime.
            </p>
            <button
              onClick={() => onOpenChat()}
              className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs py-2 rounded-xl transition-colors cursor-pointer"
            >
              Start Pawsy Chat
            </button>
          </div>

        </div>

        {/* Disclaimer & Copyright */}
        <div className="pt-8 text-center space-y-3 text-xs text-slate-500">
          <div className="inline-flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-xl text-slate-400 max-w-2xl text-left sm:text-center mx-auto">
            <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
            <p className="text-[11px]">
              <strong>AI Assistant Disclaimer:</strong> Pawsy AI provides information from the official clinic FAQ. It does not provide medical diagnoses or replace direct veterinary consultation. In emergencies, please call the clinic directly.
            </p>
          </div>

          <p>© {new Date().getFullYear()} Park Ridge Animal Hospital & Browns Plains Veterinary Surgery. All rights reserved.</p>
        </div>

      </div>
    </footer>
  );
};
