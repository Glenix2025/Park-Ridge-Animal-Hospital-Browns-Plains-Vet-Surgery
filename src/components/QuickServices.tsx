import React from 'react';
import {
  Stethoscope,
  Syringe,
  Bath,
  Dog,
  Smile,
  Scissors,
  Activity,
  QrCode,
  Home,
  MessageSquare,
  ArrowRight
} from 'lucide-react';

interface QuickServicesProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export const QuickServices: React.FC<QuickServicesProps> = ({ onOpenChat }) => {
  const services = [
    {
      title: "Consultations & Health Checks",
      desc: "20-minute standard consultations. 30 minutes for new clients, new puppies or kittens to ensure thorough, gentle care.",
      icon: Stethoscope,
      prompt: "How long is a consultation and how do I book?"
    },
    {
      title: "AVA Vaccination Protocols",
      desc: "Following Australian Veterinary Association guidelines: 3 puppy/kitten vaccinations followed by annual boosters with complete health check.",
      icon: Syringe,
      prompt: "What vaccinations do you provide for puppies and kittens?"
    },
    {
      title: "Hydrobath & Grooming Salon",
      desc: "$20 Saturday hydrobaths at Park Ridge (8:30am-12pm). Full grooming Tue/Wed/Thu at our in-house salon Shaggy Dog Doos.",
      icon: Bath,
      badge: "$20 Hydrobaths",
      prompt: "Do you offer grooming or hydrobaths?"
    },
    {
      title: "Puppy Preschool & Canine College",
      desc: "4-week Puppy Preschool for pups 8-12 weeks on Mon & Wed evenings. Ongoing Canine College obedience for dogs over 20 weeks.",
      icon: Dog,
      prompt: "Do you run puppy training classes?"
    },
    {
      title: "Free Dental Health Checks",
      desc: "Complimentary dental check-ups, dental x-rays, scale & polish cleaning, extractions, dental diets and home care products.",
      icon: Smile,
      badge: "Free Check",
      prompt: "What dental care services do you offer?"
    },
    {
      title: "Surgical & Orthopaedic Care",
      desc: "Routine desexing, soft tissue procedures (lumps, bladder stones, caesareans), and in-house orthopaedic fracture/ligament repairs.",
      icon: Scissors,
      prompt: "What surgical services do you offer?"
    },
    {
      title: "Digital X-Ray & Ultrasound Diagnostics",
      desc: "Digital X-ray & ultrasound at Park Ridge (with free transfers for Browns Plains patients), plus in-house blood, urine & skin lab.",
      icon: Activity,
      prompt: "What diagnostic equipment do you have?"
    },
    {
      title: "Microchipping & Pet Identification",
      desc: "Council requirement by 12 weeks of age. We also provide our own free local pet identification system for peace of mind.",
      icon: QrCode,
      prompt: "Is microchipping available and required?"
    },
    {
      title: "House Calls & End-of-Life Care",
      desc: "Home consultations for senior or anxious pets, ongoing palliative care, and peaceful in-home euthanasia when the time comes.",
      icon: Home,
      prompt: "Do you offer house calls or end of life care?"
    }
  ];

  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-100/80 px-3 py-1 rounded-full border border-teal-200">
            Comprehensive Logan West Pet Care
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
            Veterinary Services at Park Ridge & Browns Plains
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Over 250 years of combined team experience dedicated to keeping your dogs, cats, and small animals healthy, active, and happy.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => {
            const IconComponent = s.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md hover:border-teal-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center border border-teal-100 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {s.badge && (
                      <span className="text-[11px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-0.5 rounded-full">
                        {s.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-800 transition-colors">
                    {s.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                    {s.desc}
                  </p>
                </div>

                <button
                  onClick={() => onOpenChat(s.prompt)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-50 hover:bg-teal-50 text-teal-800 hover:text-teal-900 font-semibold text-xs px-3 py-2.5 rounded-xl border border-slate-200 hover:border-teal-300 transition-all cursor-pointer group/btn"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-teal-600 group-hover/btn:scale-110 transition-transform" />
                  <span>Ask Pawsy About This</span>
                  <ArrowRight className="w-3 h-3 text-teal-600 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
