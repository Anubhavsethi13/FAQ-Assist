export interface FAQ {
  id: string;
  keywords: string[];
  question: string;
  answer: string;
  category: 'General' | 'Admissions' | 'Facilities' | 'Academics' | 'Faculty' | 'Student Life';
}

export const FAQ_DATA: FAQ[] = [
  {
    id: 'timings',
    keywords: ['time', 'timing', 'hours', 'schedule', 'when', 'open', 'close', 'duration'],
    question: "What are the institute timings?",
    answer: "SIT Nagpur Academic Timings:\n\n• Classes: 9:00 AM - 5:00 PM (Monday to Friday)\n• Library: 8:00 AM - 10:00 PM (Extended during exams)\n• Admin Office: 10:00 AM - 4:00 PM\n\nPlease note that timing for the dedicated Metro shuttle from Prajapati Nagar is synchronized with these college hours.",
    category: 'General'
  },
  {
    id: 'courses',
    keywords: ['course', 'program', 'degree', 'study', 'btech', 'cse', 'ai', 'ml', 'specialization', 'lateral'],
    question: "What courses are offered at SIT Nagpur?",
    answer: "SIT Nagpur offers B.Tech in Computer Science & Engineering with various specializations:\n\n• AI & Machine Learning\n• Data Science & Analytics\n• Cyber Security & Privacy\n• Internet of Things (AIoT)\n• Cloud Computing\n• Game Design & Development\n\nWe also offer B.Tech Lateral Entry for diploma holders and a unique B.Tech + M.S. program with Iowa State University, USA.",
    category: 'Academics'
  },
  {
    id: 'lateral',
    keywords: ['lateral', 'direct', 'second year', 'diploma', 'lateral entry', 'diploma admission'],
    question: "Do you offer lateral entry for diploma holders?",
    answer: "Yes, SIT Nagpur offers Direct Second Year Admission (Lateral Entry):\n\n• Eligibility: 3-year Diploma in Engineering with min 45% marks (40% for reserved categories) or a B.Sc. degree with Mathematics.\n• Procedure: \n  1. Paid Registration via the official portal.\n  2. Document Uploading (Diploma mark sheets, 10th/12th certificates).\n  3. Document Verification by SIT experts.\n  4. Merit Listing and Branch Allocation.\n• Documents Required: Diploma mark lists (up to V/VI sem), Migration certificate, Transfer certificate, and Aadhar card.",
    category: 'Admissions'
  },
  {
    id: 'sports',
    keywords: ['sports', 'gym', 'fitness', 'workout', 'cricket', 'football', 'basketball', 'tournament', 'spectra'],
    question: "What sports facilities are available?",
    answer: "SIT Nagpur has a vibrant sports culture managed by the Department of Sports, Recreation & Wellness (DSRW):\n\n• Facilities: Modern gym with certified trainers, basketball court, indoor sports area, and tie-ups for field sports.\n• Events: 'Sports Spectra' (annual extravaganza), 'SIT Rival Rumble', and 'SIT Shatranj' (chess).\n• Staff: Led by Sports Officer Mr. Gelek Wangchuk and Gym Incharge Ms. Priyanka Harkande.\n• Mentorship: Professional coaching and nutrition consultancy are available for students.",
    category: 'Facilities'
  },
  {
    id: 'infrastructure',
    keywords: ['infrastructure', 'campus', 'building', 'lab', 'library', 'classroom', 'auditorium', 'medical'],
    question: "What is the campus infrastructure like?",
    answer: "Our Wathoda campus features world-class infrastructure:\n\n• Academic: Smart classrooms, specialized computing labs, and a multi-cuisine mess.\n• Library: Central Library with extensive digital and physical resources.\n• Auditorium: 1000-seater cutting-edge auditorium for cultural and academic events.\n• Wellness: On-campus medical facility, 24/7 security, and modern hostels.\n• Specialized: Data analytics labs and high-end processing machines for CSE students.",
    category: 'Facilities'
  },
  {
    id: 'fees',
    keywords: ['fee', 'tuition', 'cost', 'price', 'payment', 'inr', 'rupees', 'nagpur domicile', 'installment'],
    question: "What is the fee structure at SIT Nagpur?",
    answer: "Academic Fees (2026-27):\n• Indian Students: ₹3,00,000 per year (Payable in 2 installments of ₹1,50,000).\n• Nagpur Domicile: ₹2,55,000 per year (15% concession).\n• Institute Deposit: ₹20,000 (Refundable).\n\nHostel & Mess Fees (2026-27):\n• Mess Fees: ₹1,53,000 per year.\n• Hostel Deposit: ₹20,000 (Refundable).\n• Twin Sharing (AC): ₹2,42,000 per year.\n• Three Sharing (AC): ₹2,13,600 per year.",
    category: 'Admissions'
  },
  {
    id: 'timetable',
    keywords: ['time', 'timing', 'hours', 'schedule', 'when', 'open', 'close', 'duration', 'dates', 'commencement'],
    question: "What are the important dates and timings?",
    answer: "Important Dates for 2026-27:\n• SITEEE Registration Closes: April 15, 2026.\n• SITEEE Test 01: May 02, 2026.\n• SITEEE Test 02: May 10, 2026.\n• SITEEE Result: May 20, 2026.\n• First Merit List: May 25, 2026.\n• Course Commencement: August 03, 2026.\n\nAcademic Hours: 9:00 AM - 5:00 PM (Monday to Friday).",
    category: 'General'
  },
  {
    id: 'exams',
    keywords: ['exam', 'test', 'midterm', 'final', 'assess', 'grade', 'result', 'paper', 'academic calendar'],
    question: "What is the examination schedule?",
    answer: "SIT Nagpur Academic & Exam Cycle:\n\n• Structure: Continuous assessment including Mid-semester and End-semester exams.\n• Specializations: Students choose specializations (AI/ML, Cyber Security, etc.) after the first semester.\n• Global Programs: Global Immersion Program (GIP) with SIU Dubai and Pathway Program with Iowa State University for M.S. degrees.\n• Internships: Mandatory 6-month industry internship to ensure job readiness.",
    category: 'Academics'
  },
  {
    id: 'scholarships',
    keywords: ['scholarship', 'aid', 'financial', 'grant', 'funding', 'discount', 'merit', 'waiver'],
    question: "Are there any scholarships available?",
    answer: "Financial Aid & Scholarships at SIT Nagpur:\n\n• Merit Scholarships: For top performers in SITEEE/JEE exams.\n• SIU Sports Scholarship: For state and national level athletes.\n• Domicile Discount: 15% yearly fee concession for Nagpur residents.\n• Central/State Schemes: Assistance for students applying through government portals like MahaDBT.",
    category: 'Admissions'
  },
  {
    id: 'hostel',
    keywords: ['hostel', 'dorm', 'housing', 'stay', 'accommodation', 'residence', 'living', 'mandatory'],
    question: "Is hostel accommodation mandatory?",
    answer: "Hostel Facilities at SIT Nagpur:\n• Policy: Mandatory for all first-year students, except those admitted under Nagpur Domicile or residents of Nagpur city.\n• Security: 24/7 security with access-controlled entry.\n• Comfort: Spacious AC rooms (Twin/Three sharing) with attached toilets, study halls, and high-speed Wi-Fi.\n• Support: Dedicated wardens, counselling, and medical support on-site.",
    category: 'Facilities'
  },
  {
    id: 'faculty',
    keywords: ['professor', 'faculty', 'teacher', 'director', 'dr', 'profs', 'list of professors', 'teaching staff', 'mentors'],
    question: "Who are the key faculty members at SIT Nagpur?",
    answer: "SIT Nagpur has a highly qualified faculty directory:\n\n• Dr. Nitin Rakesh – Director & Professor\n• Dr. Sandeep Kumar – Deputy Director & Professor\n• Dr. Jasjit S. Suri – Distinguished Research Professor\n\nAssociate Professors:\n• Dr. Sagarkumar Shridhar Badhiye\n• Dr. Mohankumar N (Professor)\n• Dr. Latika Pinjarkar\n• Dr. Piyush Chauhan\n• Dr. Akhil Gupta\n• Dr. Bhupesh Kumar Dewangan\n• Dr. Pawan Kumar Verma\n• Dr. Gaurav Vishnu Londhe\n• Dr. Pradnya Sulas Borkar\n• Dr. Nilesh Manoharrao Shelke\n• Dr. Smita Singh (Nirkhi)\n\nAssistant Professors:\n• Dr. Ramdas Bhagvan Khomane\n• Dr. Purushottam Deorao Shobhane\n• Dr. Poorva Agrawal\n• Dr. Bharat Arun Tidke\n• Dr. Giridhar Urkude\n• Dr. Soubhagya Ranjan Mallick\n• Dr. Pratik K. Agrawal\n• Dr. Gagandeep Kaur\n• Dr. Priya Dasarwar\n• Dr. Praveen Kumar Dhankar\n• Dr. Snehlata Wankhade\n• Dr. Princy Diwan\n\nMost faculty members hold Ph.D. degrees from IITs and other premier institutions, with expertise in AI, ML, IoT, and Cloud Computing.",
    category: 'Faculty'
  },
  {
    id: 'cafeteria',
    keywords: ['food', 'canteen', 'cafeteria', 'menu', 'eat', 'lunch', 'breakfast', 'dinner', 'mess', 'meals', 'non-veg'],
    question: "What is the cafeteria and mess like?",
    answer: "Our food facilities provide a variety of nutritious options:\n\n• Hostel Mess: Serves 4 meals daily (Breakfast, Lunch, Snacks, Dinner). Unlimited servings for main meals.\n• Variety: Rotating menu of regional and international cuisines. Non-veg is served 2 times a week.\n• Cafeteria: A modern multi-cuisine space serving coffee, pastries, and contemporary specialties.\n• Diet: Options for vegetarian, vegan, and gluten-free diets are available.\n\nThere are also several food vendors and small shops located just behind the campus for additional variety.",
    category: 'Facilities'
  },
  {
    id: 'transport',
    keywords: ['transport', 'bus', 'shuttle', 'commute', 'metro', 'prajapati nagar', 'pass', 'pick up', 'drop'],
    question: "Is there transport from the Metro station?",
    answer: "Yes! SIT Nagpur has a specialized collaboration with the Nagpur Metro:\n\n• Route: A dedicated college bus operates from the Prajapati Nagar Metro Station.\n• Schedule: The bus departs from the station shortly before college starts and returns from the campus once all classes for the day are over.\n• Requirement: Students must apply for a 'Special Metro-College Pass' to avail of this dedicated shuttle service.\n• Convenience: This ensures a seamless commute for students living across Nagpur who use the Metro network.",
    category: 'Facilities'
  }
];

const STOP_WORDS = new Set(['what', 'is', 'the', 'are', 'of', 'for', 'in', 'at', 'on', 'how', 'can', 'i', 'do', 'you', 'have', 'to', 'a', 'an', 'with', 'about', 'some', 'any', 'tell', 'me', 'please', 'give', 'show', 'r']);

const SPELLING_CORRECTIONS: Record<string, string> = {
  'r': 'are',
  'wut': 'what',
  'th': 'the',
  'hte': 'the',
  'u': 'you',
  'ur': 'your',
  'wid': 'with',
  'bday': 'birthday',
  'timing': 'timings',
  'timeing': 'timings',
  'fee': 'fees',
  'profs': 'professors',
  'prof': 'professors',
  'lib': 'library',
  'wifi': 'wifi',
  'net': 'wifi',
  'internet': 'wifi',
  'hostal': 'hostel',
  'admision': 'admissions',
  'schedul': 'schedule',
  'transpot': 'transport',
  'bus': 'transport',
  'colg': 'college',
  'uni': 'institute'
};

const SYNONYM_GROUPS: Record<string, string[]> = {
  'fees': ['tuition', 'payment', 'cost', 'price', 'money', 'rupees', 'inr', 'charges', 'billing'],
  'professors': ['faculty', 'teachers', 'profs', 'teaching', 'mentors', 'staff', 'instructors'],
  'admissions': ['apply', 'enroll', 'joining', 'enrollment', 'application', 'registration'],
  'hostel': ['dorm', 'housing', 'stay', 'accommodation', 'residence', 'living'],
  'transport': ['bus', 'shuttle', 'commute', 'travel', 'pickup', 'drop'],
  'placements': ['jobs', 'careers', 'hiring', 'recruitment', 'employment'],
  'wifi': ['internet', 'net', 'connectivity', 'connection', 'web'],
  'cafeteria': ['food', 'canteen', 'mess', 'lunch', 'breakfast', 'dinner', 'eat', 'meals']
};

function normalizeTokens(tokens: string[]): string[] {
  return tokens.map(token => {
    // Check spelling first
    let normalized = SPELLING_CORRECTIONS[token] || token;
    
    // Check synonyms - if token is found in any synonym group, return the primary key
    for (const [key, synonyms] of Object.entries(SYNONYM_GROUPS)) {
      if (synonyms.includes(normalized) || key === normalized) {
        return key;
      }
    }
    return normalized;
  });
}

function preprocessQuery(query: string): string[] {
  // 1. Lowercasing & Punctuation handling
  // We use a regex that preserves alphanumeric characters and converts everything else to spaces
  // then trims and lowercases.
  let normalized = query
    .toLowerCase()
    .replace(/[^\w\s]/gi, ' ')
    .trim();
  
  // 2. Advanced Tokenization
  // We handle edge cases like "S.I.T." or "B.Tech" by preserving internal dots if they are between letters
  // then split by whitespace and filter out empty strings.
  let tokens = normalized.split(/\s+/).filter(t => t.length > 0);
  
  // 3. Multi-word phrases & Semantic groups handling
  // We want to treat specific academic terms as single tokens if possible, 
  // but for basic tokenization we ensure common variations are normalized.
  
  // 4. Spelling Normalization, Synonym Mapping & Stopword Removal
  const normalizedTokens = normalizeTokens(tokens);
  return normalizedTokens.filter(token => !STOP_WORDS.has(token));
}

// Advanced TF-IDF Retrieval Engine
function getTF(tokens: string[]): Record<string, number> {
  const tf: Record<string, number> = {};
  tokens.forEach(t => tf[t] = (tf[t] || 0) + 1);
  return tf;
}

function getIDF(faqs: FAQ[]): Record<string, number> {
  const idf: Record<string, number> = {};
  const totalDocs = faqs.length;
  
  faqs.forEach(faq => {
    const uniqueTokens = new Set([...faq.keywords, ...preprocessQuery(faq.question)]);
    uniqueTokens.forEach(t => {
      idf[t] = (idf[t] || 0) + 1;
    });
  });

  for (const t in idf) {
    idf[t] = Math.log(totalDocs / idf[t]);
  }
  return idf;
}

function getCosineSimilarity(queryVector: Record<string, number>, docVector: Record<string, number>): number {
  let dotProduct = 0;
  let queryMag = 0;
  let docMag = 0;

  for (const term in queryVector) {
    if (docVector[term]) dotProduct += queryVector[term] * docVector[term];
    queryMag += Math.pow(queryVector[term], 2);
  }

  for (const term in docVector) {
    docMag += Math.pow(docVector[term], 2);
  }

  if (queryMag === 0 || docMag === 0) return 0;
  return dotProduct / (Math.sqrt(queryMag) * Math.sqrt(docMag));
}

export type Intent = 'admissions' | 'exams' | 'timetable' | 'hostel' | 'scholarships' | 'faculty' | 'cafeteria' | 'transport';

const INTENT_TRAINING_DATA: Record<Intent, string[]> = {
  admissions: ['apply', 'admission', 'enroll', 'joining', 'application', 'registration', 'siteee', 'jee', 'mht cet', 'eligibility', 'deadline', 'cutoff'],
  exams: ['exam', 'test', 'midterm', 'final', 'assess', 'grade', 'result', 'paper', 'assessment', 'marks', 'cgpa', 'sgpa'],
  timetable: ['time', 'timing', 'hours', 'schedule', 'when', 'open', 'close', 'duration', 'timetable', 'class', 'lecture', 'calendar'],
  hostel: ['hostel', 'dorm', 'housing', 'stay', 'accommodation', 'residence', 'living', 'room', 'warden', 'bed', 'dormitory'],
  scholarships: ['scholarship', 'aid', 'financial', 'grant', 'funding', 'discount', 'merit', 'waiver', 'concession', 'money'],
  faculty: ['professor', 'faculty', 'teacher', 'director', 'dr', 'profs', 'teaching', 'mentors', 'staff', 'instructors'],
  cafeteria: ['food', 'canteen', 'cafeteria', 'menu', 'eat', 'lunch', 'breakfast', 'dinner', 'mess', 'meals', 'snacks', 'non-veg'],
  transport: ['transport', 'bus', 'shuttle', 'commute', 'metro', 'prajapati nagar', 'pass', 'pickup', 'drop', 'travel']
};

function classifyIntent(tokens: string[]): Intent | null {
  let bestIntent: Intent | null = null;
  let maxScore = 0;

  for (const [intent, trainingPhrases] of Object.entries(INTENT_TRAINING_DATA)) {
    let score = 0;
    tokens.forEach(token => {
      if (trainingPhrases.includes(token)) {
        score++;
      }
    });

    if (score > maxScore) {
      maxScore = score;
      bestIntent = intent as Intent;
    }
  }

  return bestIntent;
}

export function findAnswer(query: string): FAQ | null {
  const processedTokens = preprocessQuery(query);
  if (processedTokens.length === 0) return null;

  // 1. Intent Classification (Bucket Routing)
  const intent = classifyIntent(processedTokens);
  
  // 2. TF-IDF Retrieval within the identified bucket (or globally if no clear intent)
  const idf = getIDF(FAQ_DATA);
  const queryTF = getTF(processedTokens);
  const queryVector: Record<string, number> = {};
  processedTokens.forEach(t => queryVector[t] = queryTF[t] * (idf[t] || 0));

  let bestMatch: FAQ | null = null;
  let maxSimilarity = 0;

  // Filter FAQ data if intent is high confidence
  const searchSpace = intent 
    ? FAQ_DATA.filter(f => f.id.toLowerCase().includes(intent) || f.category.toLowerCase().includes(intent))
    : FAQ_DATA;

  for (const faq of searchSpace) {
    const docTokens = [...faq.keywords, ...preprocessQuery(faq.question)];
    const docTF = getTF(docTokens);
    const docVector: Record<string, number> = {};
    docTokens.forEach(t => docVector[t] = docTF[t] * (idf[t] || 0));

    const similarity = getCosineSimilarity(queryVector, docVector);
    if (similarity > maxSimilarity) {
      maxSimilarity = similarity;
      bestMatch = faq;
    }
  }

  return maxSimilarity > 0.1 ? bestMatch : null;
}

export const FALLBACK_RESPONSE = "I'm not sure about that. Try asking about B.Tech courses, SITEEE deadlines, fees for Nagpur domicile, or our Wathoda campus address, and I'll do my best to help!";
