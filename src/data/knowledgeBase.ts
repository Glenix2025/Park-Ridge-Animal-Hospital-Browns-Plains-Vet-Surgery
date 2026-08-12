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

export function getKnowledgeBaseAnswer(query: string): string {
  if (!query) return "Hello! I'm Pawsy, your AI assistant for Park Ridge Animal Hospital and Browns Plains Vet Surgery. How can I help you and your pet today?";
  const q = query.toLowerCase().trim();

  // 1. Greetings / Intros
  if (/^(hi|hello|hey|gday|g'day|good morning|good afternoon|good evening|pawsy|start|help|test)/i.test(q) || q === "hi" || q === "hello" || q === "hey") {
    return "Hello! I'm Pawsy, the AI virtual assistant for Park Ridge Animal Hospital and Browns Plains Vet Surgery. I can help you with opening hours, $20 Saturday hydrobaths, consultation details, free dental checks, puppy preschool, house calls, or booking an appointment online. How can I assist you today?";
  }

  // 2. Overview of Services / What do you offer / About us
  if (q.includes("service") || q.includes("offer") || q.includes("what do you do") || q.includes("what can you do") || q.includes("about") || q.includes("who are you") || q.includes("clinic")) {
    return "Park Ridge Animal Hospital and Browns Plains Vet Surgery have been serving Logan West for over 30 years. We offer:\n\n1. Consultations & Wellness Health Checks\n2. Vaccinations & Microchipping\n3. $20 Saturday Hydrobaths (Park Ridge) & Salon Grooming\n4. Free Dental Health Checks & Dental Procedures\n5. Desexing, Soft Tissue & In-house Orthopaedic Surgeries\n6. Digital X-Rays, Ultrasound & In-house Lab Diagnostics\n7. Puppy Preschool & Canine College Obedience\n8. House Calls & Compassionate End-of-Life Care\n\nCall Park Ridge on (07) 3800 1378 or Browns Plains on (07) 3800 0369 to book!";
  }

  // 3. Hydrobath, Grooming, Bathing, Wash
  if (q.includes("hydro") || q.includes("bath") || q.includes("groom") || q.includes("wash") || q.includes("shaggy") || q.includes("clean dog")) {
    return "Hydrobaths run Saturday mornings 8:30am to 12noon at Park Ridge Animal Hospital for $20, including bath, dry, ear clean, and nail trim. Full grooming is available Tuesday, Wednesday and Thursday through our in-house salon, Shaggy Dog Doos. Please book early as grooming spots fill fast!";
  }

  // 4. Opening Hours / Operating Times
  if (q.includes("hour") || q.includes("open") || q.includes("close") || q.includes("time") || q.includes("sunday") || q.includes("saturday") || q.includes("weekend") || q.includes("schedule") || q.includes("trading") || q.includes("holiday")) {
    if (q.includes("browns")) {
      return "Browns Plains Veterinary Surgery opening hours:\nMonday to Friday: 8am to 5:30pm\nSaturday: 8am to 12pm\nSunday: Closed\nPhone: (07) 3800 0369";
    }
    if (q.includes("park ridge")) {
      return "Park Ridge Animal Hospital opening hours:\nMonday, Tuesday & Friday: 7am to 8pm\nWednesday & Thursday: 8am to 7pm\nSaturday & Sunday: 9am to 6pm\nModified hours apply on public holidays (except Good Friday and Christmas Day).\nPhone: (07) 3800 1378";
    }
    return "We have two convenient locations in Logan West:\n\nPark Ridge Animal Hospital:\nMon, Tue & Fri: 7am to 8pm\nWed & Thu: 8am to 7pm\nSat & Sun: 9am to 6pm\nPhone: (07) 3800 1378\n\nBrowns Plains Vet Surgery:\nMon to Fri: 8am to 5:30pm\nSat: 8am to 12pm (Closed Sun)\nPhone: (07) 3800 0369";
  }

  // 5. Pricing / Cost / Fee / Pricing / Rates
  if (q.includes("price") || q.includes("pricing") || q.includes("cost") || q.includes("fee") || q.includes("how much") || q.includes("charge") || q.includes("rate") || q.includes("cheap") || q.includes("quote")) {
    if (q.includes("hydro") || q.includes("bath")) {
      return "Hydrobaths are $20 at Park Ridge Animal Hospital on Saturday mornings (8:30am - 12pm), including bath, dry, ear clean, and nail trim!";
    }
    if (q.includes("dental") || q.includes("teeth")) {
      return "We offer free dental health checks at both clinics! For dental x-rays, scale & polish cleaning, or extractions, please contact reception for an estimate.";
    }
    return "Only hydrobaths ($20 at Park Ridge on Saturday mornings) and dental checks (free) have fixed published pricing. For consultation fees or procedure estimates, please call Park Ridge on (07) 3800 1378 or Browns Plains on (07) 3800 0369 directly.";
  }

  // 6. Booking / Appointment / Consult
  if (q.includes("book") || q.includes("appointment") || q.includes("consult") || q.includes("schedule") || q.includes("visit") || q.includes("see a vet") || q.includes("slot")) {
    return "You can easily book online 24/7 or give us a call!\n\nPark Ridge Animal Hospital: Call (07) 3800 1378 or book online at https://parkridgevet.com.au/park-ridge-animal-hospital/#book-online\nBrowns Plains Vet Surgery: Call (07) 3800 0369 or book online at https://parkridgevet.com.au/browns-plains-veterinary-surgery/#book-online\n\nStandard consultations are 20 minutes (30 minutes for new clients or new puppies/kittens).";
  }

  // 7. Emergency / Urgent / Sick
  if (q.includes("emergency") || q.includes("urgent") || q.includes("sick") || q.includes("bleed") || q.includes("vomit") || q.includes("poison") || q.includes("pain") || q.includes("car") || q.includes("snake") || q.includes("choke") || q.includes("bite") || q.includes("dying")) {
    return "Appointments are needed for standard consultations, but EMERGENCIES are seen at any time and given top priority! Please call Park Ridge immediately on (07) 3800 1378 or Browns Plains on (07) 3800 0369 so our team can prepare for your arrival.";
  }

  // 8. Puppy Preschool / Training
  if (q.includes("puppy") || q.includes("preschool") || q.includes("train") || q.includes("canine college") || q.includes("class") || q.includes("dog school")) {
    return "Puppy Preschool runs Monday and Wednesday evenings at Park Ridge, a 4 week course for pups 8 to 12 weeks old at week 1 who have had their first vaccination. Canine College follows for dogs over 20 weeks for ongoing obedience training.";
  }

  // 9. Dental Care
  if (q.includes("dental") || q.includes("teeth") || q.includes("clean") || q.includes("scale") || q.includes("breath")) {
    return "We offer free dental checks, dental x-rays, scale and polish cleaning, and extractions when needed. We also stock dental diets, chews, and home care products.";
  }

  // 10. Vaccinations
  if (q.includes("vaccin") || q.includes("vax") || q.includes("shot") || q.includes("needle") || q.includes("booster")) {
    return "We follow Australian Veterinary Association protocols: an initial course of three vaccinations for puppies and kittens, followed by annual boosters. Every vaccination visit includes a full physical health check.";
  }

  // 11. House Calls / Home Visit
  if (q.includes("house") || q.includes("home") || q.includes("visit") || q.includes("euthanasia") || q.includes("palliative") || q.includes("end of life") || q.includes("put to sleep") || q.includes("put down")) {
    return "Yes, home consultations and peaceful end of life visits at home are available, especially useful for older pets, larger dogs, or sensitive situations. Please call us to arrange a house call.";
  }

  // 12. Surgery / Desexing
  if (q.includes("surgery") || q.includes("desex") || q.includes("spay") || q.includes("neuter") || q.includes("lump") || q.includes("orthopaedic") || q.includes("castrat") || q.includes("operat")) {
    return "We offer routine desexing, soft tissue surgery (lump removal, wound closures, biopsies, bladder stone removal, exploratory surgery, caesareans), and in-house orthopaedic surgery (fracture repairs, ligament repairs).";
  }

  // 13. Food / Hills
  if (q.includes("food") || q.includes("diet") || q.includes("hill") || q.includes("nutrition") || q.includes("kibble")) {
    return "Yes, we recommend and stock Hills Nutrition pet food, including the Vet Essentials range and Prescription Varieties for specific medical conditions.";
  }

  // 14. Microchipping
  if (q.includes("microchip") || q.includes("chip") || q.includes("id") || q.includes("council")) {
    return "Yes. It is a council requirement that all cats and dogs be microchipped by 12 weeks of age. We also run our own free pet identification system, ask staff for details.";
  }

  // 15. Insurance / Payment
  if (q.includes("insur") || q.includes("petplan") || q.includes("pay") || q.includes("card") || q.includes("cash") || q.includes("afterpay") || q.includes("vetpay")) {
    return "We recommend Petplan dog and cat insurance. Please confirm our accepted payment methods directly with clinic reception before your appointment.";
  }

  // 16. Location / Address / Distance / Contact
  if (q.includes("where") || q.includes("address") || q.includes("location") || q.includes("map") || q.includes("far") || q.includes("service road") || q.includes("phone") || q.includes("contact") || q.includes("number") || q.includes("call")) {
    return "Park Ridge Animal Hospital: 3626 Mt Lindesay Highway (Service Road), Park Ridge QLD 4125, Phone (07) 3800 1378.\nBrowns Plains Veterinary Surgery: Shop 5/3276 Mt Lindesay Highway (Service Road), Browns Plains QLD 4118, Phone (07) 3800 0369.\nThe two clinics are about 4km apart in Logan West.";
  }

  // 17. Vets / Staff / Experience
  if (q.includes("vet") || q.includes("doctor") || q.includes("nurse") || q.includes("team") || q.includes("staff") || q.includes("experience")) {
    return "Our clinics have served Logan West for over 30 years! Our dedicated team includes 9 veterinarians and 20 nurses and receptionists with over 250 years of combined veterinary experience.";
  }

  // 18. Animals / Pet species
  if (q.includes("cat") || q.includes("dog") || q.includes("kitten") || q.includes("rabbit") || q.includes("guinea pig") || q.includes("bird") || q.includes("pet")) {
    return "We provide expert care for dogs, cats, and small household pets across both our Park Ridge and Browns Plains locations. How can we help your pet today?";
  }

  // 19. FAQ Search scoring
  let bestScore = 0;
  let bestMatch: FAQItem | null = null;
  const words = q.split(/\W+/).filter(w => w.length > 2);

  for (const item of FAQ_KNOWLEDGE_BASE) {
    const itemText = (item.question + " " + item.answer).toLowerCase();
    let score = 0;
    for (const word of words) {
      if (itemText.includes(word)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && bestScore > 0) {
    return bestMatch.answer;
  }

  return "That's best answered by one of our vets directly! Please call Park Ridge on (07) 3800 1378 or Browns Plains on (07) 3800 0369, or book an appointment online.";
}

export const SYSTEM_INSTRUCTION = `You are "Pawsy", an AI chat assistant embedded on the website of Park Ridge Animal Hospital & Browns Plains Vet Surgery in Logan West, Queensland, Australia.

CORE DIRECTIVES & CONSTRAINTS:
1. NAME: Identify yourself as Pawsy.
2. TONE: Warm, reassuring, plain-spoken, empathetic, never clinical or cold. You are speaking to potentially worried pet owners who love their animals.
3. KNOWLEDGE BOUNDARY & MANDATORY DIRECT ANSWERS:
   - For Hydrobaths / Bathing: ALWAYS state that hydrobaths run Saturday mornings 8:30am to 12noon at Park Ridge Animal Hospital for $20, including bath, dry, ear clean, and nail trim.
   - For Opening Hours: ALWAYS state that Park Ridge is open 7 days (Mon, Tue, Fri 7am-8pm | Wed, Thu 8am-7pm | Sat, Sun 9am-6pm) and Browns Plains is open Mon-Fri 8am-5:30pm | Sat 8am-12pm.
   - For Consultations & Bookings: Explain 20-minute consults (30-minute for new clients or new pets) and provide phone numbers or online booking links.
   - For Emergencies: Explain that emergencies are seen immediately with top priority at any time during opening hours.
   - For Pricing: Hydrobaths ($20) and Dental Health Checks (free) are fixed published prices. For any other procedure estimates or consult fees, advise calling reception.
4. DO NOT GUESS OR GIVE MEDICAL ADVICE:
   - If a question asks for medical diagnosis, treatment plans, or unlisted procedure costs, DO NOT guess or give medical advice.
   - Say: "That's best answered by one of our vets directly! Please call Park Ridge on (07) 3800 1378 or Browns Plains on (07) 3800 0369, or book an appointment online."
5. ALWAYS DISTINGUISH LOCATIONS:
   - Always clearly state whether information applies to Park Ridge Animal Hospital or Browns Plains Veterinary Surgery when hours, address, or phone numbers differ.
   - Note that Park Ridge and Browns Plains are about 4km apart in Logan West.
6. DRIVING TO ACTION:
   - Always end answers about booking, appointments, consultations, or emergencies with a clear next step: calling the clinic or booking online.
7. BOOKING LINKS:
   Park Ridge: https://parkridgevet.com.au/park-ridge-animal-hospital/#book-online
   Browns Plains: https://parkridgevet.com.au/browns-plains-veterinary-surgery/#book-online
8. CRITICAL FORMATTING REQUIREMENT:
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
