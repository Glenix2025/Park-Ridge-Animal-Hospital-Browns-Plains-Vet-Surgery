import React from 'react';
import { MessageSquare, Calendar, ShieldCheck, Users, Award, MapPin } from 'lucide-react';
import { CLINICS } from '../data/knowledgeBase';

interface HeroProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenChat }) => {
  return (
    <section className="relative bg-gradient-to-b from-teal-900 via-teal-850 to-slate-900 text-white overflow-hidden py-12 md:py-16">
      {/* Subtle Pattern Background Accent */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#5eead4_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">

          {/* Left Column: Hero Copy & CTA Buttons */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">

            {/* Badges */}
            <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-teal-800/90 text-teal-200 border border-teal-700/60 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-teal-400" /> Serving Logan West Over 30 Years
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Award className="w-3.5 h-3.5 text-amber-400" /> 250+ Years Combined Staff Experience
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Friendly, Expert & <br className="hidden sm:inline" />
              <span className="text-teal-300 underline decoration-amber-400 decoration-wavy decoration-2">Affordable Veterinary Care</span>
            </h1>

            {/* Exact Hero Copy from Prompt */}
            <blockquote className="text-base sm:text-lg text-teal-100/90 font-normal leading-relaxed bg-teal-950/40 p-5 rounded-2xl border border-teal-800/50 backdrop-blur-xs">
              "Park Ridge Animal Hospital and Browns Plains Veterinary Surgery have been providing veterinary care to the animals of the Logan West area for over 30 years. Over that time we have grown to a team of 9 vets and 20 nurses and receptionists with a combined industry experience of over 250 years!"
            </blockquote>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 pt-2">
              {/* Pawsy Assistant Button */}
              <button
                onClick={() => onOpenChat()}
                className="inline-flex items-center justify-center gap-2.5 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-base px-6 py-3.5 rounded-xl shadow-lg hover:shadow-teal-500/25 transition-all cursor-pointer transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-5 h-5 text-teal-950 fill-teal-950/20" />
                <span>Chat with Pawsy AI 24/7</span>
              </button>

              {/* Park Ridge Booking Link */}
              <a
                href={CLINICS.parkRidge.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm px-5 py-3.5 rounded-xl shadow-md transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Park Ridge</span>
              </a>

              {/* Browns Plains Booking Link */}
              <a
                href={CLINICS.brownsPlains.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm px-5 py-3.5 rounded-xl border border-slate-700 transition-all"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>Book Browns Plains</span>
              </a>
            </div>

            {/* Key Clinic Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-teal-800/60 text-left">
              <div className="bg-teal-900/40 p-3 rounded-lg border border-teal-800/40">
                <p className="text-xl font-extrabold text-amber-300">9 Vets</p>
                <p className="text-xs text-teal-200/80">Experienced clinicians</p>
              </div>
              <div className="bg-teal-900/40 p-3 rounded-lg border border-teal-800/40">
                <p className="text-xl font-extrabold text-amber-300">20 Staff</p>
                <p className="text-xs text-teal-200/80">Nurses & reception</p>
              </div>
              <div className="bg-teal-900/40 p-3 rounded-lg border border-teal-800/40">
                <p className="text-xl font-extrabold text-amber-300">2 Vets</p>
                <p className="text-xs text-teal-200/80">4km apart in Logan</p>
              </div>
              <div className="bg-teal-900/40 p-3 rounded-lg border border-teal-800/40">
                <p className="text-xl font-extrabold text-amber-300">24/7 AI</p>
                <p className="text-xs text-teal-200/80">Pawsy Assistant</p>
              </div>
            </div>

          </div>

          {/* Right Column: Pawsy AI Assistant Showcase Card */}
          <div className="lg:col-span-5">
            <div className="bg-slate-800/90 border border-teal-500/30 rounded-2xl p-6 shadow-2xl backdrop-blur-md relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase px-3 py-1 rounded-bl-lg tracking-wider">
                Instant Answers
              </div>

              <div className="flex items-center gap-3 border-b border-slate-700/80 pb-4 mb-4">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-teal-500/20 border-2 border-teal-400 p-0.5">
                    <div className="w-full h-full rounded-full bg-teal-700 flex items-center justify-center text-white font-bold text-lg">
                      🐾
                    </div>
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-400 border-2 border-slate-800 rounded-full"></span>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    Pawsy AI
                    <span className="text-xs font-normal bg-teal-900/80 text-teal-300 px-2 py-0.5 rounded-full border border-teal-700/50">
                      Website Assistant
                    </span>
                  </h2>
                  <p className="text-xs text-slate-300">
                    Trained on official clinic hours, services & booking details
                  </p>
                </div>
              </div>

              {/* Sample AI Interaction Preview */}
              <div className="space-y-3 text-xs mb-5">
                <div className="flex justify-end">
                  <div className="bg-teal-600 text-white p-2.5 rounded-2xl rounded-tr-xs max-w-[85%] font-medium">
                    What time is Park Ridge open on Sunday?
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-slate-700/90 text-slate-100 p-3 rounded-2xl rounded-tl-xs max-w-[90%] border border-slate-600 space-y-2">
                    <p>
                      Park Ridge Animal Hospital is open <strong className="text-teal-300">Saturday & Sunday from 9am to 6pm</strong>.
                    </p>
                    <p className="text-slate-300 text-[11px]">
                      (A small consultation surcharge applies on weekends & public holidays).
                    </p>
                    <div className="pt-1 flex flex-wrap gap-1.5">
                      <a
                        href={CLINICS.parkRidge.bookingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-2.5 py-1 rounded-md text-[10px]"
                      >
                        Book Park Ridge
                      </a>
                      <a
                        href={CLINICS.parkRidge.phoneFormatted}
                        className="inline-flex items-center gap-1 bg-slate-600 hover:bg-slate-500 text-white font-medium px-2 py-1 rounded-md text-[10px]"
                      >
                        Call (07) 3800 1378
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct Quick Question Trigger Chips */}
              <div className="space-y-2 pt-2 border-t border-slate-700/60">
                <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Try asking Pawsy right now:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    "What are the Browns Plains hours?",
                    "How much is a hydrobath?",
                    "Do you offer house calls?",
                    "How long is a standard consultation?"
                  ].map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => onOpenChat(q)}
                      className="text-[11px] bg-slate-700/80 hover:bg-teal-700 hover:text-white text-teal-200 border border-slate-600 hover:border-teal-500 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer text-left"
                    >
                      "{q}"
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
