import React, { useState } from 'react';
import { ChevronDown, MessageSquare, Search, BookOpen, HelpCircle } from 'lucide-react';
import { FAQ_KNOWLEDGE_BASE, FAQItem } from '../data/knowledgeBase';

interface FAQExplorerProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export const FAQExplorer: React.FC<FAQExplorerProps> = ({ onOpenChat }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<number | null>(1); // Open item #1 by default

  const categories = [
    { id: 'all', label: 'All FAQs' },
    { id: 'hours', label: 'Hours & Locations' },
    { id: 'appointments', label: 'Appointments & Consults' },
    { id: 'services', label: 'Services & Care' },
    { id: 'general', label: 'General Info & Pricing' }
  ];

  const filteredFAQs = FAQ_KNOWLEDGE_BASE.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-16 bg-slate-100 border-t border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Title */}
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Official Knowledge Base (21 Questions)
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Pawsy AI Data Source & Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto">
            Browse the official knowledge base that powers Pawsy AI. Every answer comes directly from Park Ridge Animal Hospital & Browns Plains Vet Surgery.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-4 rounded-2xl shadow-xs border border-slate-200 mb-8 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search knowledge base (e.g. hydrobath, hours, surgery, insurance, pricing)..."
              className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-200 focus:border-teal-600 focus:bg-white rounded-xl outline-none transition-all"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {filteredFAQs.length === 0 ? (
            <div className="bg-white p-8 text-center rounded-2xl border border-slate-200 text-slate-500">
              <HelpCircle className="w-8 h-8 mx-auto text-slate-400 mb-2" />
              <p className="font-semibold text-sm">No exact match found in the knowledge base.</p>
              <p className="text-xs text-slate-400 mt-1 mb-4">You can ask Pawsy directly or call our clinic team!</p>
              <button
                onClick={() => onOpenChat(searchQuery)}
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-4 py-2 rounded-xl"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                Ask Pawsy: "{searchQuery}"
              </button>
            </div>
          ) : (
            filteredFAQs.map((faq) => {
              const isExpanded = expandedId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`bg-white rounded-2xl border transition-all overflow-hidden ${
                    isExpanded ? 'border-teal-400 shadow-md' : 'border-slate-200 shadow-2xs hover:border-slate-300'
                  }`}
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : faq.id)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-teal-50 text-teal-800 text-xs font-bold flex items-center justify-center shrink-0 border border-teal-200">
                        {faq.id}
                      </span>
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                        {faq.question}
                      </h3>
                    </div>

                    <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-teal-600' : ''}`} />
                  </button>

                  {isExpanded && (
                    <div className="px-4 sm:px-5 pb-5 pt-0 border-t border-slate-100 text-xs sm:text-sm text-slate-700 space-y-4">
                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 leading-relaxed font-normal mt-3">
                        {faq.answer}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded border border-teal-200">
                          {faq.category}
                        </span>

                        <button
                          onClick={() => onOpenChat(faq.question)}
                          className="inline-flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Ask Pawsy in Chat</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
};
