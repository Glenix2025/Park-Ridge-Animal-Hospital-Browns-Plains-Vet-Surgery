import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickServices } from './components/QuickServices';
import { LocationsSection } from './components/LocationsSection';
import { FAQExplorer } from './components/FAQExplorer';
import { Footer } from './components/Footer';
import { ChatWidget } from './components/ChatWidget';
import { ChatLauncher } from './components/ChatLauncher';
import { MascotAvatar } from './components/MascotAvatar';
import { MessageSquare, Calendar, Phone, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { CLINICS } from './data/knowledgeBase';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInitialPrompt, setChatInitialPrompt] = useState<string | undefined>(undefined);

  const handleOpenChat = (prompt?: string) => {
    setChatInitialPrompt(prompt);
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-teal-200 selection:text-teal-900 flex flex-col antialiased">
      {/* Sticky Top Header */}
      <Header onOpenChat={handleOpenChat} />

      {/* Main Page Layout */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero onOpenChat={handleOpenChat} />

        {/* Primary Focus Feature: Pawsy AI Interactive Showcase Banner */}
        <section className="bg-gradient-to-r from-teal-900 via-teal-800 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-y border-teal-700 shadow-inner">
          <div className="max-w-7xl mx-auto">
            <div className="bg-slate-900/90 border border-teal-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-teal-800/60">
                <div className="flex items-center gap-4">
                  <div className="relative shrink-0">
                    <MascotAvatar size="lg" className="border-2 border-teal-400 shadow-lg" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-1">
                      <Sparkles className="w-3 h-3 text-amber-400" /> Primary Assistant Focus
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                      Meet Pawsy — Your 24/7 Veterinary Assistant
                    </h2>
                    <p className="text-xs sm:text-sm text-teal-100/90 mt-0.5">
                      Trained exclusively on official knowledge base data for Park Ridge Animal Hospital & Browns Plains Vet Surgery.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleOpenChat()}
                  className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold text-sm sm:text-base px-6 py-3.5 rounded-xl shadow-lg transition-all cursor-pointer transform hover:-translate-y-0.5 shrink-0"
                >
                  <MessageSquare className="w-5 h-5 fill-slate-950/20" />
                  <span>Launch Pawsy Assistant</span>
                </button>
              </div>

              {/* Sample Prompts Feature Grid */}
              <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-teal-950/50 p-4 rounded-2xl border border-teal-800/60 space-y-2">
                  <p className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" /> Opening Hours & Locations
                  </p>
                  <p className="text-xs text-slate-300">
                    Find opening times, public holiday hours, and location details for Park Ridge vs Browns Plains.
                  </p>
                  <button
                    onClick={() => handleOpenChat("What are the opening hours for Park Ridge and Browns Plains?")}
                    className="text-xs text-amber-300 font-semibold hover:underline flex items-center gap-1 pt-1 cursor-pointer"
                  >
                    Ask about hours →
                  </button>
                </div>

                <div className="bg-teal-950/50 p-4 rounded-2xl border border-teal-800/60 space-y-2">
                  <p className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" /> Bookings & Appointments
                  </p>
                  <p className="text-xs text-slate-300">
                    Learn about 20-min consults, 30-min new client visits, house calls, or emergency priorities.
                  </p>
                  <button
                    onClick={() => handleOpenChat("How long is a consultation and how do I book online?")}
                    className="text-xs text-amber-300 font-semibold hover:underline flex items-center gap-1 pt-1 cursor-pointer"
                  >
                    Ask about bookings →
                  </button>
                </div>

                <div className="bg-teal-950/50 p-4 rounded-2xl border border-teal-800/60 space-y-2">
                  <p className="text-xs font-bold text-teal-300 uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Services & Hydrobaths
                  </p>
                  <p className="text-xs text-slate-300">
                    Get details on $20 Saturday hydrobaths, free dental checks, vaccinations, and puppy preschool.
                  </p>
                  <button
                    onClick={() => handleOpenChat("What services do you offer including hydrobaths and dental care?")}
                    className="text-xs text-amber-300 font-semibold hover:underline flex items-center gap-1 pt-1 cursor-pointer"
                  >
                    Ask about services →
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Quick Services Overview */}
        <QuickServices onOpenChat={handleOpenChat} />

        {/* Locations, Hours & Booking Section */}
        <LocationsSection onOpenChat={handleOpenChat} />

        {/* FAQ Explorer */}
        <FAQExplorer onOpenChat={handleOpenChat} />
      </main>

      {/* Footer */}
      <Footer onOpenChat={handleOpenChat} />

      {/* Expanded Pawsy AI Chatbot Modal Panel */}
      <ChatWidget
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        initialPrompt={chatInitialPrompt}
      />

      {/* Collapsed Fixed Bottom Right Chat Launcher Widget */}
      <ChatLauncher
        isOpen={isChatOpen}
        onOpenChat={() => {
          setChatInitialPrompt(undefined);
          setIsChatOpen(true);
        }}
      />
    </div>
  );
}
