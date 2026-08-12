import React from 'react';
import { MapPin, Phone, Clock, Calendar, ExternalLink, AlertTriangle, MessageSquare } from 'lucide-react';
import { CLINICS } from '../data/knowledgeBase';

interface LocationsSectionProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export const LocationsSection: React.FC<LocationsSectionProps> = ({ onOpenChat }) => {
  return (
    <section id="locations" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-700 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            Two Convenient Clinics in Logan West
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900">
            Our Locations, Hours & Online Booking
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Located just 4km apart, Park Ridge Animal Hospital and Browns Plains Vet Surgery offer coordinated care and shared patient records across both facilities.
          </p>
        </div>

        {/* Side-by-Side Clinic Cards */}
        <div id="booking" className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">

          {/* Park Ridge Animal Hospital Card */}
          <div className="bg-gradient-to-br from-teal-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-teal-800 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-teal-500 text-slate-950 font-extrabold text-[11px] uppercase px-4 py-1.5 rounded-bl-2xl tracking-wider">
              Main Hospital | Open 7 Days
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300 font-bold text-xl shrink-0">
                  📍
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-white">{CLINICS.parkRidge.name}</h3>
                  <p className="text-xs text-teal-300 font-medium">3626 Mt Lindesay Highway, Park Ridge</p>
                </div>
              </div>

              <div className="space-y-4 my-6 text-xs sm:text-sm text-teal-100">
                {/* Address */}
                <div className="flex items-start gap-3 bg-teal-950/50 p-3.5 rounded-xl border border-teal-800/60">
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Hospital Address:</p>
                    <p className="text-teal-200">{CLINICS.parkRidge.address}</p>
                    <a
                      href={CLINICS.parkRidge.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-amber-300 hover:underline font-semibold mt-1"
                    >
                      Open in Google Maps <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 bg-teal-950/50 p-3.5 rounded-xl border border-teal-800/60">
                  <Phone className="w-5 h-5 text-teal-300 shrink-0" />
                  <div>
                    <p className="font-bold text-white">Direct Phone Line:</p>
                    <a
                      href={CLINICS.parkRidge.phoneFormatted}
                      className="text-lg font-extrabold text-amber-300 hover:text-amber-200 transition-colors"
                    >
                      {CLINICS.parkRidge.phone}
                    </a>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="bg-teal-950/50 p-4 rounded-xl border border-teal-800/60 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-white mb-1">
                    <Clock className="w-4 h-4 text-teal-300" />
                    <span>Hospital Hours:</span>
                  </div>
                  {CLINICS.parkRidge.hours.map((h, i) => (
                    <p key={i} className={`text-xs ${i === 3 ? 'text-amber-300/90 italic pt-1 border-t border-teal-800/60' : 'text-teal-100'}`}>
                      {h}
                    </p>
                  ))}
                  <p className="text-[11px] text-teal-300/80 pt-1">
                    🐶 Hydrobaths: Saturdays 8:30am - 12noon ($20)
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-4 border-t border-teal-800/80">
              <a
                href={CLINICS.parkRidge.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Online at Park Ridge</span>
              </a>

              <button
                onClick={() => onOpenChat("What are Park Ridge Animal Hospital's opening hours and contact details?")}
                className="w-full inline-flex items-center justify-center gap-2 bg-teal-800/60 hover:bg-teal-700/80 text-teal-200 font-semibold text-xs px-4 py-2.5 rounded-xl border border-teal-700/50 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Ask Pawsy About Park Ridge</span>
              </button>
            </div>
          </div>

          {/* Browns Plains Veterinary Surgery Card */}
          <div className="bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-slate-800 text-white font-extrabold text-[11px] uppercase px-4 py-1.5 rounded-bl-2xl tracking-wider">
              Local Surgery | Mon to Sat
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-100 border border-teal-200 flex items-center justify-center text-teal-800 font-bold text-xl shrink-0">
                  🏥
                </div>
                <div>
                  <h3 className="text-2xl font-extrabold text-slate-900">{CLINICS.brownsPlains.name}</h3>
                  <p className="text-xs text-teal-700 font-semibold">Shop 5/3276 Mt Lindesay Hwy, Browns Plains</p>
                </div>
              </div>

              <div className="space-y-4 my-6 text-xs sm:text-sm text-slate-700">
                {/* Address */}
                <div className="flex items-start gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <MapPin className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Surgery Address:</p>
                    <p className="text-slate-600">{CLINICS.brownsPlains.address}</p>
                    <a
                      href={CLINICS.brownsPlains.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-teal-700 hover:underline font-semibold mt-1"
                    >
                      Open in Google Maps <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  <Phone className="w-5 h-5 text-teal-700 shrink-0" />
                  <div>
                    <p className="font-bold text-slate-900">Direct Phone Line:</p>
                    <a
                      href={CLINICS.brownsPlains.phoneFormatted}
                      className="text-lg font-extrabold text-teal-800 hover:text-teal-900 transition-colors"
                    >
                      {CLINICS.brownsPlains.phone}
                    </a>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                    <Clock className="w-4 h-4 text-teal-700" />
                    <span>Surgery Hours:</span>
                  </div>
                  {CLINICS.brownsPlains.hours.map((h, i) => (
                    <p key={i} className={`text-xs ${h.includes('Closed') ? 'font-bold text-rose-700' : 'text-slate-700'}`}>
                      {h}
                    </p>
                  ))}
                  <p className="text-[11px] text-slate-500 pt-1">
                    *(Complimentary transfers available for Park Ridge imaging/surgery)
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2.5 pt-4 border-t border-slate-200">
              <a
                href={CLINICS.brownsPlains.bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all"
              >
                <Calendar className="w-4 h-4 text-amber-300" />
                <span>Book Online at Browns Plains</span>
              </a>

              <button
                onClick={() => onOpenChat("What are Browns Plains Veterinary Surgery opening hours and contact details?")}
                className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs px-4 py-2.5 rounded-xl border border-slate-200 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-3.5 h-3.5 text-teal-700" />
                <span>Ask Pawsy About Browns Plains</span>
              </button>
            </div>
          </div>

        </div>

        {/* Emergency & Consultation Notice Box */}
        <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-slate-900">
          <div className="w-12 h-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0 font-bold">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="flex-1 text-center sm:text-left space-y-1">
            <h4 className="font-extrabold text-base text-amber-950">
              Emergency Care & Consultation Policy
            </h4>
            <p className="text-xs sm:text-sm text-slate-700">
              Appointments are needed for standard consultations, but <strong>emergencies are seen at any time and given top priority</strong>. If your pet is critically ill or injured, call Park Ridge immediately on <strong>(07) 3800 1378</strong> or Browns Plains on <strong>(07) 3800 0369</strong>.
            </p>
          </div>
          <button
            onClick={() => onOpenChat("Do I need an appointment or how are emergencies handled?")}
            className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl shrink-0 transition-colors cursor-pointer"
          >
            Emergency FAQ
          </button>
        </div>

      </div>
    </section>
  );
};
