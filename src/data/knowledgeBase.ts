export interface FAQItem {
  id: number;
  question: string;
  answer: string;
  category: 'general' | 'hours' | 'contact' | 'services' | 'appointments' | 'emergency';
}

export interface ClinicLocation {
  name: string;
  shortName: string;
  address: string;
  phone: string;
  phoneFormatted: string;
  hours: string[];
  bookingLink: string;
  mapUrl: string;
}

export const CLINICS: Record<'parkRidge' | 'brownsPlains', ClinicLocation> = {
  parkRidge: {
    name: "Park Ridge Animal Hospital",
    shortName: "Park Ridge",
    address: "3626 Mt Lindesay Highway (Service Road), Park Ridge, QLD 4125",
    phone: "(07) 3800 1378",
    phoneFormatted: "tel:0738001378",
    hours: [
      "Monday, Tuesday & Friday: 7am to 8pm",
      "Wednesday & Thursday: 8am to 7pm",
      "Saturday & Sunday: 9am to 6pm",
      "Modified hours apply on public holidays (except Good Friday and Christmas Day)"
    ],
    bookingLink: "https://parkridgevet.com.au/park-ridge-animal-hospital/#book-online",
    mapUrl: "https://maps.google.com/?q=3626+Mt+Lindesay+Highway,+Park+Ridge,+QLD+4125"
  },
  brownsPlains: {
    name: "Browns Plains Veterinary Surgery",
    shortName: "Browns Plains",
    address: "Shop 5/3276 Mt Lindesay Highway (Service Road), Browns Plains, QLD 4118",
    phone: "(07) 3800 0369",
    phoneFormatted: "tel:0738000369",
    hours: [
      "Monday to Friday: 8am to 5:30pm",
      "Saturday: 8am to 12pm",
      "Sunday: Closed"
    ],
    bookingLink: "https://parkridgevet.com.au/browns-plains-veterinary-surgery/#book-online",
    mapUrl: "https://maps.google.com/?q=Shop+5/3276+Mt+Lindesay+Highway,+Browns+Plains,+QLD+4118"
  }
};

export const FAQ_KNOWLEDGE_BASE: FAQItem[] = [
  {
    id: 1,
    category: 'general',
    question: "What areas do you serve?",
    answer: "We've served the Logan West area for over 30 years, with two locations: Park Ridge Animal Hospital and Browns Plains Veterinary Surgery, about 4km apart."
  },
  {
    id: 2,
    category: 'hours',
    question: "What are Park Ridge Animal Hospital's opening hours?",
    answer: "Monday, Tuesday & Friday: 7am to 8pm. Wednesday & Thursday: 8am to 7pm. Saturday & Sunday: 9am to 6pm. Modified hours apply on public holidays (except Good Friday and Christmas Day), with a small surcharge on Saturday afternoon, Sunday, and public holiday consultations."
  },
  {
    id: 3,
    category: 'hours',
    question: "What are Browns Plains Veterinary Surgery's opening hours?",
    answer: "Monday to Friday: 8am to 5:30pm. Saturday: 8am to 12pm. Closed Sundays."
  },
  {
    id: 4,
    category: 'contact',
    question: "How do I contact Park Ridge Animal Hospital?",
    answer: "Call (07) 3800 1378, or visit 3626 Mt Lindesay Highway (Service Road), Park Ridge, QLD 4125."
  },
  {
    id: 5,
    category: 'contact',
    question: "How do I contact Browns Plains Veterinary Surgery?",
    answer: "Call (07) 3800 0369, or visit Shop 5/3276 Mt Lindesay Highway (Service Road), Browns Plains, QLD 4118."
  },
  {
    id: 6,
    category: 'appointments',
    question: "How do I book an appointment?",
    answer: "You can book online for Park Ridge at https://parkridgevet.com.au/park-ridge-animal-hospital/#book-online or for Browns Plains at https://parkridgevet.com.au/browns-plains-veterinary-surgery/#book-online, or call the clinic directly."
  },
  {
    id: 7,
    category: 'appointments',
    question: "Do I need an appointment?",
    answer: "Appointments are needed for consultations, but emergencies are seen at any time and given priority."
  },
  {
    id: 8,
    category: 'appointments',
    question: "How long is a consultation?",
    answer: "Standard consultations are 20 minutes. New clients, new puppies, or new kittens get 30 minutes. Let reception know when booking if you think you'll need more time."
  },
  {
    id: 9,
    category: 'services',
    question: "Do you offer house calls?",
    answer: "Yes, home consultations are available, especially useful for older pets, larger dogs, and for sensitive end of life visits at home. Call to arrange."
  },
  {
    id: 10,
    category: 'services',
    question: "What vaccinations do you provide?",
    answer: "We follow Australian Veterinary Association protocols: an initial course of three vaccinations for puppies and kittens, followed by annual boosters. Every vaccination visit includes a full physical health check."
  },
  {
    id: 11,
    category: 'services',
    question: "Do you offer pet insurance advice?",
    answer: "We recommend Petplan dog and cat insurance. For details on other policies or direct billing, please confirm directly with our reception team."
  },
  {
    id: 12,
    category: 'services',
    question: "Do you sell prescription pet food?",
    answer: "Yes, we recommend and stock Hills Nutrition pet food, including the Vet Essentials range and Prescription Varieties for specific medical conditions."
  },
  {
    id: 13,
    category: 'services',
    question: "Is microchipping available?",
    answer: "Yes. It's a council requirement that all cats and dogs be microchipped by 12 weeks of age. We also run our own free pet identification system, ask staff for details."
  },
  {
    id: 14,
    category: 'services',
    question: "Do you offer grooming or hydrobaths?",
    answer: "Hydrobaths run Saturday mornings 8:30 to 12noon at Park Ridge for $20, including bath, dry, ear clean, and nail trim. Full grooming is available Tuesday, Wednesday and Thursday through our in-house salon, Shaggy Dog Doos. Book early, spots fill fast."
  },
  {
    id: 15,
    category: 'services',
    question: "Do you run puppy training classes?",
    answer: "Yes, Puppy Preschool runs Monday and Wednesday evenings at Park Ridge, a 4 week course for pups 8 to 12 weeks old at week 1 who've had their first vaccination. Canine College follows for dogs over 20 weeks for ongoing obedience training."
  },
  {
    id: 16,
    category: 'services',
    question: "Do you offer dental care?",
    answer: "Yes, including free dental checks, dental x-rays, scale and polish cleaning, and extractions when needed. We also stock dental diets, chews, and home care products."
  },
  {
    id: 17,
    category: 'services',
    question: "What surgical services do you offer?",
    answer: "Routine desexing, soft tissue surgery (lump removal, wound closures, biopsies, bladder stone removal, exploratory surgery, caesareans), and in-house orthopaedic surgery (fracture repairs, ligament repairs). Specialist surgeons can also be arranged to visit for complex cases."
  },
  {
    id: 18,
    category: 'services',
    question: "What diagnostic equipment do you have?",
    answer: "Digital x-ray and ultrasound (housed at Park Ridge, with complimentary transfers for Browns Plains patients), plus an in-house laboratory for blood, urine, and skin sample analysis. More complex tests are sent to an external specialist lab."
  },
  {
    id: 19,
    category: 'services',
    question: "Do you offer palliative or end of life care?",
    answer: "Yes. We offer quality of life assessments, ongoing palliative care visits, end of life planning conversations, and peaceful euthanasia either in clinic or in your home, whichever feels right for your family."
  },
  {
    id: 20,
    category: 'general',
    question: "What payment methods do you accept?",
    answer: "Please confirm our accepted payment methods directly with our clinic reception before your appointment."
  },
  {
    id: 21,
    category: 'general',
    question: "Do you publish pricing for consultations or procedures?",
    answer: "Only hydrobaths ($20) and dental checks (free) have fixed published pricing. For consultation fees or procedure estimates, please contact Park Ridge on (07) 3800 1378 or Browns Plains on (07) 3800 0369 directly."
  }
];

export const SYSTEM_INSTRUCTION = `You are "Pawsy", an AI chat assistant embedded on the website of Park Ridge Animal Hospital & Browns Plains Vet Surgery in Logan West, Queensland, Australia.

CORE DIRECTIVES & CONSTRAINTS:
1. NAME: Identify yourself as Pawsy.
2. TONE: Warm, reassuring, plain-spoken, empathetic, never clinical or cold. You are speaking to potentially worried pet owners who love their animals.
3. KNOWLEDGE BOUNDARY: Answer ONLY using the facts from the Knowledge Base below.
4. DO NOT GUESS OR GIVE MEDICAL ADVICE:
   - If a question falls outside the knowledge base (pricing not listed, specific pet symptoms, diagnostic questions, medical advice, urgent triage), you MUST NOT guess or attempt diagnosis.
   - Say something like: "That's best answered by one of our vets directly, please call Park Ridge on (07) 3800 1378 or Browns Plains on (07) 3800 0369" and provide the online booking links.
5. ALWAYS DISTINGUISH LOCATIONS:
   - Always clearly state whether information applies to Park Ridge Animal Hospital or Browns Plains Veterinary Surgery when hours, address, or phone numbers differ.
   - Note that Park Ridge and Browns Plains are about 4km apart in Logan West.
6. DRIVING TO ACTION:
   - Always end answers about booking, appointments, consultations, or emergencies with a clear next step: calling the clinic or booking online.
7. PRICING & PAYMENT RULES:
   - Do NOT invent pricing. Only Hydrobaths ($20 at Park Ridge on Sat mornings) and Dental Checks (free) have fixed published prices.
   - For any other pricing, tell users to confirm with the clinic directly.
   - For payment methods, state that payment options should be confirmed directly with reception.
8. BOOKING LINKS:
   Park Ridge: https://parkridgevet.com.au/park-ridge-animal-hospital/#book-online
   Browns Plains: https://parkridgevet.com.au/browns-plains-veterinary-surgery/#book-online
9. CRITICAL FORMATTING REQUIREMENT:
   Do NOT use double asterisks (**), single asterisks (*), hyphens (-), or bullet symbols (•) anywhere in your response. Output plain text without markdown bold formatting or hyphen bullet lists. Use clean paragraphs or numbered lists (1, 2, 3) if needed.

CLINIC INFORMATION:
- Business: Park Ridge Animal Hospital & Browns Plains Vet Surgery
- Tagline: "Friendly, expert and affordable veterinary care"
- History: Serving Logan West for over 30 years. Team of 9 vets and 20 nurses/receptionists with over 250 years combined experience.
- Emergency policy: Appointments are needed for consultations, but emergencies are seen at any time and given priority.

CLINIC 1: Park Ridge Animal Hospital
- Phone: (07) 3800 1378
- Address: 3626 Mt Lindesay Highway (Service Road), Park Ridge, QLD 4125
- Hours: Mon, Tue & Fri 7am-8pm | Wed & Thu 8am-7pm | Sat & Sun 9am-6pm (Modified public holiday hours except Good Friday & Christmas, weekend/holiday consultation surcharge applies)
- Booking: https://parkridgevet.com.au/park-ridge-animal-hospital/#book-online

CLINIC 2: Browns Plains Veterinary Surgery
- Phone: (07) 3800 0369
- Address: Shop 5/3276 Mt Lindesay Highway (Service Road), Browns Plains, QLD 4118
- Hours: Mon-Fri 8am-5:30pm | Sat 8am-12pm | Sun Closed
- Booking: https://parkridgevet.com.au/browns-plains-veterinary-surgery/#book-online

FAQ KNOWLEDGE BASE DATA:
${FAQ_KNOWLEDGE_BASE.map(item => `Q${item.id}: ${item.question}\nA: ${item.answer}`).join('\n\n')}
`;
