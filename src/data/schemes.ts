import { LanguageOption, Scheme } from "../types";

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: "kn-IN",
    nativeLabel: "ಕನ್ನಡ",
    englishLabel: "Kannada",
    greeting:
      "ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ನಮ್ಮ ಯೋಜನೆ ಸಹಾಯಕ. ಕರ್ನಾಟಕದ ಗ್ಯಾರಂಟಿ ಯೋಜನೆಗಳು, ರೈತರ ಸಹಾಯಧನ, ಆರೋಗ್ಯ ವಿಮೆ ಅಥವಾ ವಿದ್ಯಾರ್ಥಿವೇತನದ ಬಗ್ಗೆ ಕನ್ನಡದಲ್ಲಿ ಕೇಳಿ. ನಾನು ಸುಲಭವಾಗಿ ವಿವರಿಸುತ್ತೇನೆ.",
    micPrompt: "ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿ...",
    sampleQuestions: [
      "ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?",
      "ಪಿಎಂ ಕಿಸಾನ್ ₹6,000 ಹಣ ಪಡೆಯಲು ರೈತರು ಏನು ಮಾಡಬೇಕು?",
      "ಗೃಹ ಜ್ಯೋತಿ 200 ಯೂನಿಟ್ ಉಚಿತ ವಿದ್ಯುತ್ ಯಾರಿಗೆ ಸಿಗುತ್ತದೆ?",
      "ರೈತ ವಿದ್ಯಾನಿಧಿ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಹೇಗೆ ಅರ್ಜಿ ಹಾಕುವುದು?",
      "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಆರೋಗ್ಯ ಕಾರ್ಡ್‌ಗೆ ಅರ್ಹತೆ ಏನು?",
    ],
  },
  {
    code: "en-IN",
    nativeLabel: "English",
    englishLabel: "English (IN)",
    greeting:
      "Namaskara! I am Namma Yojana Sahayak. Ask me about Karnataka's Five Guarantees, farmer benefits, health coverage, scholarships, or central welfare schemes in simple English.",
    micPrompt: "Tap the microphone to speak...",
    sampleQuestions: [
      "What documents are needed for Gruha Lakshmi ₹2,000 monthly aid?",
      "How does Gruha Jyothi 200 free electricity units work?",
      "Which schemes can a small farmer in Mysuru apply for?",
      "How do graduates apply for Yuva Nidhi assistance?",
    ],
  },
  {
    code: "auto",
    nativeLabel: "Auto",
    englishLabel: "Auto-detect",
    greeting:
      "ನಮಸ್ಕಾರ / Namaskara! ಕನ್ನಡ, English, Hindi, Tamil, or Telugu — speak or type in whichever language you prefer, or even Kanglish. I will understand and reply clearly.",
    micPrompt: "Speak in any Indian language...",
    sampleQuestions: [
      "Gruha Lakshmi apply maadalu yav documents beku?",
      "Sandhya Suraksha pension yav vayasige sigutte?",
      "Ayushman Bharat Arogya Karnataka card details",
      "PM Kisan aur Raitha Vidya Nidhi dono mil sakte hain kya?",
    ],
  },
  {
    code: "hi-IN",
    nativeLabel: "हिंदी",
    englishLabel: "Hindi",
    greeting:
      "नमस्कार! मैं आपका योजना सहायक हूँ। कर्नाटक की सरकारी गारंटी योजनाओं और केंद्र सरकार की कल्याणकारी योजनाओं के बारे में सरल हिंदी में पूछें।",
    micPrompt: "बोलने के लिए माइक दबाएँ...",
    sampleQuestions: [
      "कर्नाटक की गृह लक्ष्मी योजना के लिए कौन से कागज चाहिए?",
      "पीएम किसान सम्मान निधि के लिए आवेदन कैसे करें?",
      "आयुष्मान भारत से ₹5 लाख का इलाज कैसे मिलेगा?",
    ],
  },
  {
    code: "ta-IN",
    nativeLabel: "தமிழ்",
    englishLabel: "Tamil",
    greeting:
      "வணக்கம்! கர்நாடக அரசின் நலத்திட்டங்கள் மற்றும் மத்திய அரசுத் திட்டங்கள் குறித்து எளிய தமிழில் கேட்கலாம்.",
    micPrompt: "பேச மைக் பட்டனை அழுத்தவும்...",
    sampleQuestions: [
      "கிருஹ லக்ஷ்மி திட்டத்திற்கு தேவையான ஆவணங்கள் என்ன?",
      "பிஎம் கிசான் திட்டத்தின் கீழ் விவசாயிகளுக்கு என்ன பயன்?",
    ],
  },
  {
    code: "te-IN",
    nativeLabel: "తెలుగు",
    englishLabel: "Telugu",
    greeting:
      "నమస్కారం! కర్ణాటక ప్రభుత్వ గ్యారంటీ పథకాలు మరియు కేంద్ర ప్రభుత్వ సంక్షేమ పథకాల గురించి సులభమైన తెలుగులో అడగండి.",
    micPrompt: "మాట్లాడటానికి మైక్ నొక్కండి...",
    sampleQuestions: [
      "గృహ లక్ష్మి పథకం కోసం ఏ పత్రాలు అవసరం?",
      "రైతు విద్యా నిధి స్కాలర్‌షిప్ ఎలా పొందాలి?",
      "ఆయుష్మాన్ భారత్ ఆరోగ్య కార్డు ఎలా పొందాలి?",
    ],
  },
  {
    code: "ml-IN",
    nativeLabel: "മലയാളം",
    englishLabel: "Malayalam",
    greeting:
      "നമസ്കാരം! കർണാടക സർക്കാരിന്റെ ഗ്യാരണ്ടി പദ്ധതികളെയും കേന്ദ്ര ക്ഷേമ പദ്ധതികളെയും കുറിച്ച് ലളിതമായ മലയാളത്തിൽ ചോദിക്കാം.",
    micPrompt: "സംസാരിക്കാൻ മൈക്ക് അമർത്തുക...",
    sampleQuestions: [
      "ഗൃഹലക്ഷ്മി പദ്ധതിക്ക് അപേക്ഷിക്കാൻ എന്തൊക്കെ രേഖകൾ വേണം?",
      "പിഎം കിസാൻ ₹6,000 സഹായം എങ്ങനെ ലഭിക്കും?",
      "ആയുഷ്മാൻ ഭാരത് ആരോഗ്യ കാർഡ് യോഗ്യത എന്താണ്?",
    ],
  },
  {
    code: "mr-IN",
    nativeLabel: "मराठी",
    englishLabel: "Marathi",
    greeting:
      "नमस्कार! कर्नाटक सरकारच्या गॅरंटी योजना आणि केंद्र सरकारच्या कल्याणकारी योजनांविषयी सोप्या मराठीत विचारा.",
    micPrompt: "बोलण्यासाठी माइक दाबा...",
    sampleQuestions: [
      "गृहलक्ष्मी योजनेसाठी कोणती कागदपत्रे लागतात?",
      "पीएम किसान सन्मान निधीसाठी अर्ज कसा करायचा?",
      "संध्या सुरक्षा पेन्शन योजनेची पात्रता काय आहे?",
    ],
  },
  {
    code: "bn-IN",
    nativeLabel: "বাংলা",
    englishLabel: "Bengali",
    greeting:
      "নমস্কার! কর্ণাটক সরকারের গ্যারান্টি প্রকল্প এবং কেন্দ্রীয় সরকারি কল্যাণ প্রকল্প সম্পর্কে সহজ বাংলায় জিজ্ঞাসা করুন।",
    micPrompt: "কথা বলতে মাইক চাপুন...",
    sampleQuestions: [
      "গৃহ লক্ষ্মী প্রকল্পের জন্য কী কী কাগজপত্র লাগবে?",
      "পিএম কিষাণ ₹6,000 সহায়তার জন্য কীভাবে আবেদন করবেন?",
      "আয়ুষ্মান ভারত স্বাস্থ্য কার্ডের যোগ্যতা কী?",
    ],
  },
  {
    code: "gu-IN",
    nativeLabel: "ગુજરાતી",
    englishLabel: "Gujarati",
    greeting:
      "નમસ્કાર! કર્ણાટક અને કેન્દ્ર સરકારની કલ્યાણકારી યોજનાઓ વિશે સરળ ગુજરાતીમાં પૂછો.",
    micPrompt: "બોલવા માટે માઇક દબાવો...",
    sampleQuestions: [
      "પીએમ કિસાન ₹6,000 સહાય માટે કયા દસ્તાવેજો જોઈએ?",
      "આયુષ્માન ભારત હેલ્થ કાર્ડ કેવી રીતે બને?",
      "પીએમ મુદ્રા લોન માટે અરજી કેવી રીતે કરવી?",
    ],
  },
  {
    code: "pa-IN",
    nativeLabel: "ਪੰਜਾਬੀ",
    englishLabel: "Punjabi",
    greeting:
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਕਰਨਾਟਕ ਅਤੇ ਕੇਂਦਰ ਸਰਕਾਰ ਦੀਆਂ ਭਲਾਈ ਸਕੀਮਾਂ ਬਾਰੇ ਆਸਾਨ ਪੰਜਾਬੀ ਵਿੱਚ ਪੁੱਛੋ।",
    micPrompt: "ਬੋਲਣ ਲਈ ਮਾਈਕ ਦਬਾਓ...",
    sampleQuestions: [
      "ਪੀਐਮ ਕਿਸਾਨ ₹6,000 ਲਈ ਅਰਜ਼ੀ ਕਿਵੇਂ ਦੇਣੀ ਹੈ?",
      "ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ ਹੈਲਥ ਕਾਰਡ ਲਈ ਕਿਹੜੇ ਕਾਗਜ਼ ਚਾਹੀਦੇ ਹਨ?",
      "ਸੁਕੰਨਿਆ ਸਮ੍ਰਿੱਧੀ ਯੋਜਨਾ ਬਾਰੇ ਦੱਸੋ।",
    ],
  },
  {
    code: "or-IN",
    nativeLabel: "ଓଡ଼ିଆ",
    englishLabel: "Odia",
    greeting:
      "ନମସ୍କାର! କର୍ଣ୍ଣାଟକ ଏବଂ କେନ୍ଦ୍ର ସରକାରଙ୍କ କଲ୍ୟାଣମୂଳକ ଯୋଜନା ବିଷୟରେ ସରଳ ଓଡ଼ିଆରେ ପଚାରନ୍ତୁ।",
    micPrompt: "କହିବା ପାଇଁ ମାଇକ୍ ଦବାନ୍ତୁ...",
    sampleQuestions: [
      "ପିଏମ୍ କିସାନ୍ ₹6,000 ପାଇଁ କେଉଁ କାଗଜପତ୍ର ଦରକାର?",
      "ଆୟୁଷ୍ମାନ ଭାରତ କାର୍ଡର ଯୋଗ୍ୟତା କ’ଣ?",
      "ପିଏମ୍ ଆବାସ ଯୋଜନାରେ କିପରି ଆବେଦନ କରିବେ?",
    ],
  },
];

export const KARNATAKA_SCHEMES: Scheme[] = [
  {
    id: "gruha-lakshmi",
    titleEn: "Gruha Lakshmi",
    titleKn: "ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆ",
    level: "Karnataka State",
    category: "Guarantees",
    benefitSummaryEn: "Monthly financial support to woman head of household",
    benefitSummaryKn: "ಕುಟುಂಬದ ಯಜಮಾನಿ ಮಹಿಳೆಗೆ ಮಾಸಿಕ ಆರ್ಥಿಕ ನೆರವು",
    benefitAmount: "₹2,000 / month",
    descriptionEn:
      "A flagship Karnataka guarantee providing direct bank transfer every month to the woman designated as head of the household on an APL, BPL, or Antyodaya ration card.",
    descriptionKn:
      "ಎಪಿಎಲ್, ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ನಮೂದಾಗಿರುವ ಮಹಿಳೆಯರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನೇರವಾಗಿ ಪ್ರತಿ ತಿಂಗಳು ₹2,000 ಜಮಾ ಮಾಡಲಾಗುತ್ತದೆ.",
    eligibilityEn: [
      "Applicant must be a woman head of household listed on the ration card.",
      "Family holds an active APL, BPL, or Antyodaya (AAY) card in Karnataka.",
      "Woman or her spouse should not be an Income Tax or GST payer.",
    ],
    eligibilityKn: [
      "ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಕುಟುಂಬದ ಯಜಮಾನಿ ಎಂದು ಹೆಸರಿರುವ ಮಹಿಳೆಯಾಗಿರಬೇಕು.",
      "ಕರ್ನಾಟಕದ ಎಪಿಎಲ್, ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ರೇಷನ್ ಕಾರ್ಡ್ ಹೊಂದಿರಬೇಕು.",
      "ಅರ್ಜಿದಾರರು ಅಥವಾ ಅವರ ಪತಿ ಆದಾಯ ತೆರಿಗೆ / ಜಿಎಸ್‌ಟಿ ಪಾವತಿದಾರರಾಗಿರಬಾರದು.",
    ],
    documentsEn: [
      "Ration card (APL / BPL / Antyodaya)",
      "Aadhaar card of applicant & spouse",
      "Aadhaar-linked bank account passbook",
      "Active mobile number",
    ],
    documentsKn: [
      "ಪಡಿತರ ಚೀಟಿ (ಎಪಿಎಲ್ / ಬಿಪಿಎಲ್ / ಅಂತ್ಯೋದಯ)",
      "ಅರ್ಜಿದಾರರ ಮತ್ತು ಪತಿಯ ಆಧಾರ್ ಕಾರ್ಡ್",
      "ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಬ್ಯಾಂಕ್ ಖಾತೆ ಪಾಸ್‌ಬುಕ್",
      "ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
    ],
    applyWhereEn: "Seva Sindhu portal, Gram One, Karnataka One, Bangalore One, or Bapuji Seva Kendra",
    applyWhereKn: "ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್, ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್, ಬೆಂಗಳೂರು ಒನ್ ಅಥವಾ ಬಾಪೂಜಿ ಸೇವಾ ಕೇಂದ್ರ",
    portalUrl: "https://sevasindhugs.karnataka.gov.in",
    portalLabel: "sevasindhugs.karnataka.gov.in",
    helpline: "1902",
    tags: {
      roles: ["homemaker", "farmer", "worker", "business", "senior"],
      rationCards: ["bpl", "aay", "apl"],
      gender: "female",
      ageGroups: ["18-35", "36-59", "60+"],
      areas: ["any"],
    },
  },
  {
    id: "gruha-jyothi",
    titleEn: "Gruha Jyothi",
    titleKn: "ಗೃಹ ಜ್ಯೋತಿ ಯೋಜನೆ",
    level: "Karnataka State",
    category: "Guarantees",
    benefitSummaryEn: "Free domestic electricity up to 200 units per month",
    benefitSummaryKn: "ತಿಂಗಳಿಗೆ 200 ಯೂನಿಟ್‌ವರೆಗೆ ಉಚಿತ ಗೃಹ ವಿದ್ಯುತ್",
    benefitAmount: "Up to 200 units",
    descriptionEn:
      "Covers residential electricity bills based on your 12-month average consumption plus a 10% buffer, capped at 200 units monthly for owners and tenants in Karnataka.",
    descriptionKn:
      "ಕರ್ನಾಟಕದ ಮನೆ ಮಾಲೀಕರು ಹಾಗೂ ಬಾಡಿಗೆದಾರರಿಗೆ ಕಳೆದ 12 ತಿಂಗಳ ಸರಾಸರಿ ವಿದ್ಯುತ್ ಬಳಕೆಗೆ ಶೇ.10 ಹೆಚ್ಚುವರಿ ಸೇರಿಸಿ ಗರಿಷ್ಠ 200 ಯೂನಿಟ್‌ವರೆಗೆ ಉಚಿತ ವಿದ್ಯುತ್ ಸೌಲಭ್ಯ.",
    eligibilityEn: [
      "Must be a residential electricity connection (not commercial) in Karnataka.",
      "Both homeowners and tenants with valid rental proof can register.",
      "Valid for one meter per household.",
    ],
    eligibilityKn: [
      "ಕರ್ನಾಟಕದಲ್ಲಿರುವ ಗೃಹ ಬಳಕೆಯ ವಿದ್ಯುತ್ ಮೀಟರ್ ಆಗಿರಬೇಕು.",
      "ಮನೆ ಮಾಲೀಕರು ಮತ್ತು ಬಾಡಿಗೆದಾರರು ಇಬ್ಬರೂ ನೋಂದಣಿ ಮಾಡಬಹುದು.",
      "ಒಂದು ಕುಟುಂಬಕ್ಕೆ ಒಂದು ಮೀಟರ್‌ಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.",
    ],
    documentsEn: [
      "Latest electricity bill (Account ID / RR Number)",
      "Aadhaar card linked to mobile number",
      "Rental agreement (if staying in a rented home)",
    ],
    documentsKn: [
      "ಇತ್ತೀಚಿನ ವಿದ್ಯುತ್ ಬಿಲ್ (Account ID / RR ಸಂಖ್ಯೆ)",
      "ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಲಿಂಕ್ ಆದ ಆಧಾರ್ ಕಾರ್ಡ್",
      "ಬಾಡಿಗೆ ಕರಾರು ಪತ್ರ (ಬಾಡಿಗೆ ಮನೆಯವರಾಗಿದ್ದರೆ)",
    ],
    applyWhereEn: "Seva Sindhu Guarantee Portal, Gram One, Karnataka One, or ESCOM office",
    applyWhereKn: "ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್, ಗ್ರಾಮ ಒನ್, ಕರ್ನಾಟಕ ಒನ್ ಅಥವಾ ವಿದ್ಯುತ್ ಕಚೇರಿ",
    portalUrl: "https://sevasindhugs.karnataka.gov.in",
    portalLabel: "sevasindhugs.karnataka.gov.in",
    helpline: "1902",
    tags: {
      roles: ["homemaker", "farmer", "student", "worker", "business", "senior"],
      rationCards: ["bpl", "aay", "apl", "none"],
      gender: "any",
      ageGroups: ["18-35", "36-59", "60+"],
      areas: ["any"],
    },
  },
  {
    id: "shakti",
    titleEn: "Shakti Scheme",
    titleKn: "ಶಕ್ತಿ ಯೋಜನೆ",
    level: "Karnataka State",
    category: "Guarantees",
    benefitSummaryEn: "Zero-fare travel in state non-luxury buses for women",
    benefitSummaryKn: "ರಾಜ್ಯದ ಸಾಮಾನ್ಯ ಸರ್ಕಾರಿ ಬಸ್‌ಗಳಲ್ಲಿ ಮಹಿಳೆಯರಿಗೆ ಉಚಿತ ಪ್ರಯಾಣ",
    benefitAmount: "Free Bus Travel",
    descriptionEn:
      "Women residents of Karnataka can travel free of cost inside the state on ordinary and express buses operated by KSRTC, BMTC, NWKRTC, and KKRTC.",
    descriptionKn:
      "ಕರ್ನಾಟಕದ ನಿವಾಸಿ ಮಹಿಳೆಯರು ಕೆಎಸ್‌ಆರ್‌ಟಿಸಿ, ಬಿಎಂಟಿಸಿ, ವಾಯುವ್ಯ ಮತ್ತು ಕಲ್ಯಾಣ ಕರ್ನಾಟಕ ಸಾರಿಗೆಯ ಸಾಮಾನ್ಯ ಬಸ್‌ಗಳಲ್ಲಿ ರಾಜ್ಯದೊಳಗೆ ಉಚಿತವಾಗಿ ಪ್ರಯಾಣಿಸಬಹುದು.",
    eligibilityEn: [
      "Women and transgender residents domiciled in Karnataka.",
      "Applies to ordinary/express state buses (excludes AC/luxury services).",
    ],
    eligibilityKn: [
      "ಕರ್ನಾಟಕದಲ್ಲಿ ವಾಸವಾಗಿರುವ ಎಲ್ಲಾ ಮಹಿಳೆಯರು ಮತ್ತು ಲಿಂಗತ್ವ ಅಲ್ಪಸಂಖ್ಯಾತರು.",
      "ಸಾಮಾನ್ಯ ಮತ್ತು ವೇಗದೂತ ಬಸ್‌ಗಳಿಗೆ ಮಾತ್ರ (ಎಸಿ/ಲಕ್ಸರಿ ಬಸ್‌ಗಳಿಗೆ ಅಲ್ಲ).",
    ],
    documentsEn: [
      "Any Karnataka photo ID with address (Aadhaar, Voter ID, Driving License, or Passport)",
      "Shakti Smart Card (when issued)",
    ],
    documentsKn: [
      "ವಿಳಾಸವಿರುವ ಕರ್ನಾಟಕದ ಭಾವಚಿತ್ರ ಗುರುತಿನ ಚೀಟಿ (ಆಧಾರ್, ವೋಟರ್ ಐಡಿ, ಡಿಎಲ್)",
      "ಶಕ್ತಿ ಸ್ಮಾರ್ಟ್ ಕಾರ್ಡ್ (ಲಭ್ಯವಾದಾಗ)",
    ],
    applyWhereEn: "No separate application needed to travel—show valid Karnataka ID to conductor",
    applyWhereKn: "ಪ್ರಯಾಣಕ್ಕೆ ಪ್ರತ್ಯೇಕ ಅರ್ಜಿ ಬೇಕಿಲ್ಲ — ನಿರ್ವಾಹಕರಿಗೆ ಕರ್ನಾಟಕದ ಗುರುತಿನ ಚೀಟಿ ತೋರಿಸಿ",
    portalUrl: "https://sevasindhugs.karnataka.gov.in",
    portalLabel: "sevasindhugs.karnataka.gov.in",
    helpline: "1902",
    tags: {
      roles: ["homemaker", "farmer", "student", "worker", "business", "senior"],
      rationCards: ["bpl", "aay", "apl", "none"],
      gender: "female",
      ageGroups: ["18-35", "36-59", "60+"],
      areas: ["any"],
    },
  },
  {
    id: "anna-bhagya",
    titleEn: "Anna Bhagya",
    titleKn: "ಅನ್ನ ಭಾಗ್ಯ ಯೋಜನೆ",
    level: "Karnataka State",
    category: "Guarantees",
    benefitSummaryEn: "10 kg free food grains per person every month",
    benefitSummaryKn: "ಪ್ರತಿ ವ್ಯಕ್ತಿಗೆ ತಿಂಗಳಿಗೆ 10 ಕೆ.ಜಿ ಉಚಿತ ಆಹಾರ ಧಾನ್ಯ",
    benefitAmount: "10 kg / person",
    descriptionEn:
      "Ensures every member of a BPL or Antyodaya household in Karnataka receives 10 kg of monthly food grains (or applicable DBT cash value for additional share) through Fair Price Shops.",
    descriptionKn:
      "ಕರ್ನಾಟಕದ ಬಿಪಿಎಲ್ ಮತ್ತು ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿಯ ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ತಿಂಗಳಿಗೆ 10 ಕೆ.ಜಿ ಆಹಾರ ಧಾನ್ಯವನ್ನು ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಗಳ ಮೂಲಕ ಉಚಿತವಾಗಿ ನೀಡಲಾಗುತ್ತದೆ.",
    eligibilityEn: [
      "Must hold an active Karnataka BPL (PHH) or Antyodaya (AAY) ration card.",
      "eKYC of family members must be completed at the Fair Price Shop.",
    ],
    eligibilityKn: [
      "ಕರ್ನಾಟಕದ ಚಾಲ್ತಿಯಲ್ಲಿರುವ ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು.",
      "ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿಯಲ್ಲಿ ಕುಟುಂಬ ಸದಸ್ಯರ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಂಡಿರಬೇಕು.",
    ],
    documentsEn: [
      "Active BPL or Antyodaya ration card",
      "Aadhaar cards of all family members for eKYC",
      "Aadhaar-linked bank account (for DBT)",
    ],
    documentsKn: [
      "ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ",
      "ಇ-ಕೆವೈಸಿಗಾಗಿ ಕುಟುಂಬ ಸದಸ್ಯರ ಆಧಾರ್ ಕಾರ್ಡ್",
      "ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಬ್ಯಾಂಕ್ ಖಾತೆ",
    ],
    applyWhereEn: "Nearest Fair Price Shop (Nyayabele Angadi) or Food & Civil Supplies portal",
    applyWhereKn: "ಸಮೀಪದ ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿ ಅಥವಾ ಆಹಾರ ಮತ್ತು ನಾಗರಿಕ ಸರಬರಾಜು ಪೋರ್ಟಲ್",
    portalUrl: "https://ahara.kar.nic.in",
    portalLabel: "ahara.kar.nic.in",
    helpline: "1967",
    tags: {
      roles: ["homemaker", "farmer", "worker", "senior", "student"],
      rationCards: ["bpl", "aay"],
      gender: "any",
      ageGroups: ["18-35", "36-59", "60+"],
      areas: ["any"],
    },
  },
  {
    id: "yuva-nidhi",
    titleEn: "Yuva Nidhi",
    titleKn: "ಯುವ ನಿಧಿ ಯೋಜನೆ",
    level: "Karnataka State",
    category: "Students & Youth",
    benefitSummaryEn: "Monthly allowance for unemployed graduates & diploma holders",
    benefitSummaryKn: "ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರು ಮತ್ತು ಡಿಪ್ಲೊಮಾಧಾರರಿಗೆ ಮಾಸಿಕ ಭತ್ಯೆ",
    benefitAmount: "₹3,000 / month",
    descriptionEn:
      "Provides ₹3,000/month to graduates and ₹1,500/month to diploma holders domiciled in Karnataka who remain unemployed 6 months after completing their 2023+ degree, for up to 2 years.",
    descriptionKn:
      "2023 ಮತ್ತು ನಂತರ ಪದವಿ ಪಡೆದು 6 ತಿಂಗಳಾದರೂ ಉದ್ಯೋಗ ಸಿಗದ ಕರ್ನಾಟಕದ ಪದವೀಧರರಿಗೆ ₹3,000 ಮತ್ತು ಡಿಪ್ಲೊಮಾಧಾರರಿಗೆ ₹1,500 ಮಾಸಿಕ ಸಹಾಯಧನವನ್ನು ಗರಿಷ್ಠ 2 ವರ್ಷ ನೀಡಲಾಗುತ್ತದೆ.",
    eligibilityEn: [
      "Resident/domicile of Karnataka for at least 6 years.",
      "Graduated or completed diploma in 2023 or later and currently unemployed.",
      "Not pursuing full-time higher education or self-employment loans.",
    ],
    eligibilityKn: [
      "ಕನಿಷ್ಠ 6 ವರ್ಷ ಕರ್ನಾಟಕದಲ್ಲಿ ವಾಸ/ವಿದ್ಯಾಭ್ಯಾಸ ಮಾಡಿರಬೇಕು.",
      "2023 ಅಥವಾ ನಂತರ ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಉತ್ತೀರ್ಣರಾಗಿ ನಿರುದ್ಯೋಗಿಯಾಗಿರಬೇಕು.",
      "ಪೂರ್ಣಕಾಲಿಕ ಉನ್ನತ ವ್ಯಾಸಂಗ ಅಥವಾ ಸರ್ಕಾರಿ ಉದ್ಯೋಗದಲ್ಲಿರಬಾರದು.",
    ],
    documentsEn: [
      "Degree / Diploma provisional certificate or marks cards",
      "Aadhaar card & Karnataka domicile proof (SSLC/study certificate)",
      "Aadhaar-linked bank account details",
    ],
    documentsKn: [
      "ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಪ್ರಮಾಣಪತ್ರ / ಅಂಕಪಟ್ಟಿ",
      "ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ",
      "ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ",
    ],
    applyWhereEn: "Seva Sindhu Guarantee Portal, Gram One, or Karnataka One",
    applyWhereKn: "ಸೇವಾ ಸಿಂಧು ಪೋರ್ಟಲ್, ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಕರ್ನಾಟಕ ಒನ್",
    portalUrl: "https://sevasindhugs.karnataka.gov.in",
    portalLabel: "sevasindhugs.karnataka.gov.in",
    helpline: "1902",
    tags: {
      roles: ["student"],
      rationCards: ["bpl", "aay", "apl", "none"],
      gender: "any",
      ageGroups: ["18-35"],
      areas: ["any"],
    },
  },
  {
    id: "pm-kisan",
    titleEn: "PM Kisan Samman Nidhi",
    titleKn: "ಪಿಎಂ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ",
    level: "Central Scheme",
    category: "Farmers",
    benefitSummaryEn: "Annual income support for landholding farmer families",
    benefitSummaryKn: "ಭೂಹಿಡುವಳಿದಾರ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ಆರ್ಥಿಕ ನೆರವು",
    benefitAmount: "₹6,000 / year",
    descriptionEn:
      "Transfers ₹6,000 per year in three equal installments of ₹2,000 directly into eligible farmer bank accounts. Karnataka farmers should ensure FRUITS FID linking and eKYC.",
    descriptionKn:
      "ಅರ್ಹ ರೈತರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ವರ್ಷಕ್ಕೆ ₹6,000 ಅನ್ನು ₹2,000 ರ ಮೂರು ಕಂತುಗಳಲ್ಲಿ ನೇರವಾಗಿ ಜಮಾ ಮಾಡಲಾಗುತ್ತದೆ. ಕರ್ನಾಟಕದ ರೈತರು FRUITS ID ಮತ್ತು ಇ-ಕೆವೈಸಿ ಮಾಡಿಸುವುದು ಮುಖ್ಯ.",
    eligibilityEn: [
      "Small, marginal, or landholding farmer family with cultivable land in RTC (Pahani).",
      "FRUITS ID (Karnataka farmer registration) and eKYC completed.",
    ],
    eligibilityKn: [
      "ಹೆಸರಿನಲ್ಲಿ ಕೃಷಿ ಭೂಮಿ (ಪಹಣಿ/RTC) ಇರುವ ರೈತ ಕುಟುಂಬಗಳು.",
      "FRUITS FID ನೋಂದಣಿ ಮತ್ತು ಆಧಾರ್ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಂಡಿರಬೇಕು.",
    ],
    documentsEn: [
      "Land ownership document (RTC / Pahani)",
      "Karnataka FRUITS Farmer ID",
      "Aadhaar card & Aadhaar-seeded bank account",
    ],
    documentsKn: [
      "ಜಮೀನಿನ ಪಹಣಿ (RTC)",
      "ಕರ್ನಾಟಕ FRUITS ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ (FID)",
      "ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಆಧಾರ್ ಲಿಂಕ್ ಬ್ಯಾಂಕ್ ಖಾತೆ",
    ],
    applyWhereEn: "PM-Kisan portal, Raitha Samparka Kendra (RSK), or Gram One",
    applyWhereKn: "ಪಿಎಂ ಕಿಸಾನ್ ಪೋರ್ಟಲ್, ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ ಅಥವಾ ಗ್ರಾಮ ಒನ್",
    portalUrl: "https://pmkisan.gov.in",
    portalLabel: "pmkisan.gov.in",
    helpline: "155261",
    tags: {
      roles: ["farmer"],
      rationCards: ["bpl", "aay", "apl", "none"],
      gender: "any",
      ageGroups: ["18-35", "36-59", "60+"],
      areas: ["rural", "any"],
    },
  },
  {
    id: "raitha-vidya-nidhi",
    titleEn: "Raitha Vidya Nidhi",
    titleKn: "ರೈತ ವಿದ್ಯಾನಿಧಿ ವಿದ್ಯಾರ್ಥಿವೇತನ",
    level: "Karnataka State",
    category: "Farmers",
    benefitSummaryEn: "Higher-education scholarships for children of farmers",
    benefitSummaryKn: "ರೈತರ ಮಕ್ಕಳ ಉನ್ನತ ಶಿಕ್ಷಣಕ್ಕೆ ವಾರ್ಷಿಕ ವಿದ್ಯಾರ್ಥಿವೇತನ",
    benefitAmount: "₹2,500 – ₹11,000",
    descriptionEn:
      "Supports children of Karnataka farmers studying from PUC, ITI, and Diploma up to Degree, PG, and professional courses with yearly DBT scholarships.",
    descriptionKn:
      "ಕರ್ನಾಟಕದ ರೈತರ ಮಕ್ಕಳು ಪಿಯುಸಿ, ಐಟಿಐ, ಡಿಪ್ಲೊಮಾ, ಪದವಿ, ಸ್ನಾತಕೋತ್ತರ ಮತ್ತು ವೃತ್ತಿಪರ ಕೋರ್ಸ್‌ಗಳಲ್ಲಿ ಓದುತ್ತಿದ್ದರೆ ವಾರ್ಷಿಕ ₹2,500 ರಿಂದ ₹11,000 ವರೆಗೆ ವಿದ್ಯಾರ್ಥಿವೇತನ ನೀಡಲಾಗುತ್ತದೆ.",
    eligibilityEn: [
      "Parent must be a registered farmer in Karnataka holding a FRUITS FID.",
      "Student enrolled in recognized PUC, ITI, Diploma, UG, or PG course.",
    ],
    eligibilityKn: [
      "ಪೋಷಕರು ಕರ್ನಾಟಕದಲ್ಲಿ FRUITS FID ಹೊಂದಿರುವ ನೋಂದಾಯಿತ ರೈತರಾಗಿರಬೇಕು.",
      "ವಿದ್ಯಾರ್ಥಿಯು ಪಿಯುಸಿ/ಐಟಿಐ/ಡಿಪ್ಲೊಮಾ/ಪದವಿ/ಪಿಜಿ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರಬೇಕು.",
    ],
    documentsEn: [
      "Parent's FRUITS Farmer ID (FID)",
      "Student Aadhaar card & SATS / College Registration ID",
      "Aadhaar-linked student bank passbook",
    ],
    documentsKn: [
      "ಪೋಷಕರ FRUITS ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ",
      "ವಿದ್ಯಾರ್ಥಿಯ ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಕಾಲೇಜು ನೋಂದಣಿ ಸಂಖ್ಯೆ",
      "ವಿದ್ಯಾರ್ಥಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆ ಪಾಸ್‌ಬುಕ್",
    ],
    applyWhereEn: "Karnataka State Scholarship Portal (SSP)",
    applyWhereKn: "ಕರ್ನಾಟಕ ರಾಜ್ಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (SSP)",
    portalUrl: "https://ssp.postmatric.karnataka.gov.in",
    portalLabel: "ssp.postmatric.karnataka.gov.in",
    helpline: "1902",
    tags: {
      roles: ["farmer", "student"],
      rationCards: ["bpl", "aay", "apl", "none"],
      gender: "any",
      ageGroups: ["18-35"],
      areas: ["rural", "any"],
    },
  },
  {
    id: "arogya-karnataka",
    titleEn: "Ayushman Bharat – Arogya Karnataka",
    titleKn: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಆರೋಗ್ಯ ಕರ್ನಾಟಕ",
    level: "Joint Scheme",
    category: "Health & Housing",
    benefitSummaryEn: "Cashless hospital care coverage per family every year",
    benefitSummaryKn: "ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ",
    benefitAmount: "₹5,00,000 / year",
    descriptionEn:
      "Merged central and Karnataka health assurance providing free secondary and tertiary hospital care up to ₹5 lakh/year for BPL families (and co-payment support for APL families).",
    descriptionKn:
      "ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ ಹಾಗೂ ಎಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ಸಹ-ಪಾವತಿ (co-payment) ಆಧಾರದ ಮೇಲೆ ಚಿಕಿತ್ಸಾ ನೆರವು.",
    eligibilityEn: [
      "All Karnataka residents with a valid Ration Card and Aadhaar.",
      "BPL/AAY get 100% cashless coverage; APL get up to 30% reimbursement/co-pay.",
    ],
    eligibilityKn: [
      "ಆಧಾರ್ ಮತ್ತು ರೇಷನ್ ಕಾರ್ಡ್ ಹೊಂದಿರುವ ಎಲ್ಲಾ ಕರ್ನಾಟಕ ನಿವಾಸಿಗಳು.",
      "ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ಸಂಪೂರ್ಣ ಉಚಿತ; ಎಪಿಎಲ್ ಕುಟುಂಬಗಳಿಗೆ ಸಹ-ಪಾವತಿ ನೆರವು.",
    ],
    documentsEn: [
      "Ration card (BPL / AAY / APL)",
      "Aadhaar card of family members",
      "AB-ArK health card (generated free at govt hospitals/Gram One)",
    ],
    documentsKn: [
      "ಪಡಿತರ ಚೀಟಿ (ಬಿಪಿಎಲ್ / ಅಂತ್ಯೋದಯ / ಎಪಿಎಲ್)",
      "ಆಧಾರ್ ಕಾರ್ಡ್",
      "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಆರೋಗ್ಯ ಕಾರ್ಡ್ (ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ/ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ಲಭ್ಯ)",
    ],
    applyWhereEn: "Nearest Government Hospital, Gram One, Karnataka One, or Arogya Mithra desk",
    applyWhereKn: "ಸಮೀಪದ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆ, ಆರೋಗ್ಯ ಮಿತ್ರ ಕೇಂದ್ರ, ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಕರ್ನಾಟಕ ಒನ್",
    portalUrl: "https://arogya.karnataka.gov.in",
    portalLabel: "arogya.karnataka.gov.in",
    helpline: "1800-425-8330",
    tags: {
      roles: ["homemaker", "farmer", "worker", "business", "senior", "student"],
      rationCards: ["bpl", "aay", "apl"],
      gender: "any",
      ageGroups: ["18-35", "36-59", "60+"],
      areas: ["any"],
    },
  },
  {
    id: "sandhya-suraksha",
    titleEn: "Sandhya Suraksha Yojana",
    titleKn: "ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ ಯೋಜನೆ",
    level: "Karnataka State",
    category: "Senior & Workers",
    benefitSummaryEn: "Monthly social security pension for senior citizens",
    benefitSummaryKn: "ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾಸಿಕ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ",
    benefitAmount: "₹1,200 / month",
    descriptionEn:
      "Monthly pension support for elderly small farmers, agricultural workers, weavers, fishermen, and low-income citizens aged 65 years and above in Karnataka.",
    descriptionKn:
      "ಕರ್ನಾಟಕದ 65 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಸಣ್ಣ ರೈತರು, ಕೃಷಿ ಕಾರ್ಮಿಕರು, ನೇಕಾರರು, ಮೀನುಗಾರರು ಮತ್ತು ಕಡಿಮೆ ಆದಾಯದ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,200 ಪಿಂಚಣಿ.",
    eligibilityEn: [
      "Age 65 years or above and resident of Karnataka.",
      "Annual family income within prescribed low-income limit (below ₹20,000 for individual rules; verify locally).",
      "Not receiving another government pension.",
    ],
    eligibilityKn: [
      "65 ವರ್ಷ ಅಥವಾ ಮೇಲ್ಪಟ್ಟ ಕರ್ನಾಟಕದ ನಿವಾಸಿ.",
      "ಕಡಿಮೆ ಆದಾಯ ಹೊಂದಿರುವ ಕುಟುಂಬಗಳು (ಸ್ಥಳೀಯ ನಾಡಕಚೇರಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ).",
      "ಬೇರೆ ಯಾವುದೇ ಸರ್ಕಾರಿ ಪಿಂಚಣಿ ಪಡೆಯುತ್ತಿರಬಾರದು.",
    ],
    documentsEn: [
      "Age proof (Aadhaar / Voter ID / Doctor certificate)",
      "Income certificate & Residence proof",
      "Bank passbook or Post Office account",
    ],
    documentsKn: [
      "ವಯಸ್ಸಿನ ಪುರಾವೆ (ಆಧಾರ್ / ವೋಟರ್ ಐಡಿ / ವೈದ್ಯಕೀಯ ಪ್ರಮಾಣಪತ್ರ)",
      "ಆದಾಯ ಮತ್ತು ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ",
      "ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಖಾತೆ",
    ],
    applyWhereEn: "Nadakacheri (Atalji Janasnehi Kendra) or Gram One",
    applyWhereKn: "ನಾಡಕಚೇರಿ (ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರ) ಅಥವಾ ಗ್ರಾಮ ಒನ್",
    portalUrl: "https://nadakacheri.karnataka.gov.in",
    portalLabel: "nadakacheri.karnataka.gov.in",
    helpline: "155245",
    tags: {
      roles: ["senior", "farmer", "worker"],
      rationCards: ["bpl", "aay"],
      gender: "any",
      ageGroups: ["60+"],
      areas: ["any"],
    },
  },
  {
    id: "pm-awas",
    titleEn: "PM Awas Yojana (Housing)",
    titleKn: "ಪಿಎಂ ಆವಾಸ್ ಯೋಜನೆ (ಮನೆ ನಿರ್ಮಾಣ)",
    level: "Joint Scheme",
    category: "Health & Housing",
    benefitSummaryEn: "Housing construction assistance for homeless families",
    benefitSummaryKn: "ಸ್ವಂತ ಮನೆಯಿಲ್ಲದ ಕುಟುಂಬಗಳಿಗೆ ಮನೆ ನಿರ್ಮಾಣ ಸಹಾಯಧನ",
    benefitAmount: "₹1.2L – ₹2.5L",
    descriptionEn:
      "Helps houseless and kutcha-house families across rural (PMAY-G / Basava Vasati) and urban Karnataka (PMAY-U) build a permanent pucca house with financial subsidy.",
    descriptionKn:
      "ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸ್ವಂತ ಪಕ್ಕಾ ಮನೆಯಿಲ್ಲದ ಕುಟುಂಬಗಳಿಗೆ ಮನೆ ನಿರ್ಮಾಣಕ್ಕಾಗಿ ಸರ್ಕಾರದಿಂದ ಆರ್ಥಿಕ ಸಹಾಯಧನ ನೀಡಲಾಗುತ್ತದೆ.",
    eligibilityEn: [
      "Family should not own a pucca house anywhere in India.",
      "Priority for BPL, SC/ST, women-headed, and rural houseless families.",
    ],
    eligibilityKn: [
      "ಭಾರತದಲ್ಲಿ ಎಲ್ಲಿಯೂ ಸ್ವಂತ ಪಕ್ಕಾ ಮನೆ ಹೊಂದಿರಬಾರದು.",
      "ಬಿಪಿಎಲ್, ಮಹಿಳಾ ಮುಖ್ಯಸ್ಥರ ಕುಟುಂಬಗಳು ಮತ್ತು ಗ್ರಾಮೀಣ ವಸತಿ ರಹಿತರಿಗೆ ಆದ್ಯತೆ.",
    ],
    documentsEn: [
      "Aadhaar card & Ration card",
      "Income and Caste certificate (if applicable)",
      "Site/land ownership document or Gram Panchayat certificate",
    ],
    documentsKn: [
      "ಆಧಾರ್ ಕಾರ್ಡ್ ಮತ್ತು ಪಡಿತರ ಚೀಟಿ",
      "ಆದಾಯ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)",
      "ನಿವೇಶನ ದಾಖಲೆ ಅಥವಾ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ದೃಢೀಕರಣ",
    ],
    applyWhereEn: "Gram Panchayat (rural), Municipal Office (urban), or Rajiv Gandhi Housing Corp (Ashraya)",
    applyWhereKn: "ಗ್ರಾಮ ಪಂಚಾಯಿತಿ (ಗ್ರಾಮೀಣ), ನಗರಸಭೆ/ಪುರಸಭೆ (ನಗರ) ಅಥವಾ ಆಶ್ರಯ ಪೋರ್ಟಲ್",
    portalUrl: "https://ashraya.karnataka.gov.in",
    portalLabel: "ashraya.karnataka.gov.in",
    tags: {
      roles: ["farmer", "worker", "homemaker", "senior"],
      rationCards: ["bpl", "aay"],
      gender: "any",
      ageGroups: ["18-35", "36-59", "60+"],
      areas: ["any"],
    },
  },
  {
    id: "sukanya-samriddhi",
    titleEn: "Sukanya Samriddhi Yojana",
    titleKn: "ಸುಕನ್ಯಾ ಸಮೃದ್ಧಿ ಯೋಜನೆ",
    level: "Central Scheme",
    category: "Women & Child",
    benefitSummaryEn: "Long-term high-interest savings account for girl child",
    benefitSummaryKn: "ಹೆಣ್ಣು ಮಕ್ಕಳ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯಕ್ಕಾಗಿ ಉನ್ನತ ಬಡ್ಡಿ ಉಳಿತಾಯ",
    benefitAmount: "High Interest + Tax-Free",
    descriptionEn:
      "A government-backed savings scheme opened in the name of a girl child below age 10 at any Post Office or authorized bank, helping families build a secure education fund.",
    descriptionKn:
      "10 ವರ್ಷದೊಳಗಿನ ಹೆಣ್ಣು ಮಗುವಿನ ಹೆಸರಿನಲ್ಲಿ ಅಂಚೆ ಕಚೇರಿ ಅಥವಾ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಖಾತೆ ತೆರೆದು ಉನ್ನತ ಬಡ್ಡಿದರದೊಂದಿಗೆ ಶಿಕ್ಷಣ ಮತ್ತು ಭವಿಷ್ಯಕ್ಕೆ ಸುರಕ್ಷಿತ ನಿಧಿ ಸಂಗ್ರಹಿಸಬಹುದು.",
    eligibilityEn: [
      "Girl child must be below 10 years old at the time of opening.",
      "Maximum two accounts per family (exceptions for twins/triplets).",
    ],
    eligibilityKn: [
      "ಖಾತೆ ತೆರೆಯುವ ಸಮಯದಲ್ಲಿ ಹೆಣ್ಣು ಮಗುವಿಗೆ 10 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಾಗಿರಬೇಕು.",
      "ಒಂದು ಕುಟುಂಬದಲ್ಲಿ ಗರಿಷ್ಠ ಎರಡು ಹೆಣ್ಣು ಮಕ್ಕಳಿಗೆ ಅವಕಾಶ.",
    ],
    documentsEn: [
      "Birth certificate of the girl child",
      "Parent/guardian Aadhaar & PAN card",
      "Minimum initial deposit (₹250)",
    ],
    documentsKn: [
      "ಹೆಣ್ಣು ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ",
      "ಪೋಷಕರ ಆಧಾರ್ ಮತ್ತು ಪ್ಯಾನ್ ಕಾರ್ಡ್",
      "ಕನಿಷ್ಠ ಆರಂಭಿಕ ಠೇವಣಿ (₹250)",
    ],
    applyWhereEn: "Any India Post Office or authorized public/private sector bank",
    applyWhereKn: "ಯಾವುದೇ ಅಂಚೆ ಕಚೇರಿ (ಪೋಸ್ಟ್ ಆಫೀಸ್) ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಶಾಖೆ",
    portalUrl: "https://www.indiapost.gov.in",
    portalLabel: "indiapost.gov.in",
    tags: {
      roles: ["homemaker", "farmer", "worker", "business"],
      rationCards: ["bpl", "aay", "apl", "none"],
      gender: "any",
      ageGroups: ["18-35", "36-59"],
      areas: ["any"],
    },
  },
  {
    id: "pm-mudra",
    titleEn: "PM Mudra Yojana",
    titleKn: "ಪಿಎಂ ಮುದ್ರಾ ಯೋಜನೆ (ಸಣ್ಣ ಉದ್ಯಮ ಸಾಲ)",
    level: "Central Scheme",
    category: "Senior & Workers",
    benefitSummaryEn: "Collateral-free loans for small shops & micro-businesses",
    benefitSummaryKn: "ಸಣ್ಣ ವ್ಯಾಪಾರ ಮತ್ತು ಸ್ವಯಂ ಉದ್ಯೋಗಕ್ಕಾಗಿ ಭದ್ರತಾ ರಹಿತ ಸಾಲ",
    benefitAmount: "₹50K – ₹10L+",
    descriptionEn:
      "Helps artisans, shopkeepers, tailors, dairy owners, and small entrepreneurs across Karnataka access bank loans without collateral under Shishu, Kishore, and Tarun categories.",
    descriptionKn:
      "ಅಂಗಡಿಗಳು, ಟೈಲರಿಂಗ್, ಡೈರಿ, ಕುಶಲಕರ್ಮಿಗಳು ಮತ್ತು ಸಣ್ಣ ಉದ್ಯಮಿಗಳಿಗೆ ಯಾವುದೇ ಆಸ್ತಿ ಭದ್ರತೆ ಇಲ್ಲದೆ ಶಿಶು, ಕಿಶೋರ್ ಮತ್ತು ತರುಣ್ ವರ್ಗಗಳಲ್ಲಿ ಬ್ಯಾಂಕ್ ಸಾಲ ಸೌಲಭ್ಯ.",
    eligibilityEn: [
      "Indian citizen with a viable non-farm small business or micro-enterprise plan.",
      "Should not be a defaulter to any bank or financial institution.",
    ],
    eligibilityKn: [
      "ಸಣ್ಣ ವ್ಯಾಪಾರ ಅಥವಾ ಸ್ವಯಂ ಉದ್ಯೋಗ ಆರಂಭಿಸಲು ಅಥವಾ ವಿಸ್ತರಿಸಲು ಬಯಸುವವರು.",
      "ಯಾವುದೇ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಸಾಲ ಬಾಕಿದಾರರಾಗಿರಬಾರದು.",
    ],
    documentsEn: [
      "Identity & address proof (Aadhaar / Voter ID)",
      "Simple business plan / quotation for equipment or stock",
      "6-month bank statement & passport photos",
    ],
    documentsKn: [
      "ಗುರುತಿನ ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆ (ಆಧಾರ್ / ವೋಟರ್ ಐಡಿ)",
      "ಸರಳ ವ್ಯವಹಾರ ಯೋಜನೆ ಅಥವಾ ಯಂತ್ರೋಪಕರಣದ ಕೊಟೇಷನ್",
      "6 ತಿಂಗಳ ಬ್ಯಾಂಕ್ ಸ್ಟೇಟ್‌ಮೆಂಟ್ ಮತ್ತು ಭಾವಚಿತ್ರಗಳು",
    ],
    applyWhereEn: "Nearest Nationalized/Cooperative Bank or Jan Samarth Portal",
    applyWhereKn: "ಸಮೀಪದ ಬ್ಯಾಂಕ್ ಶಾಖೆ ಅಥವಾ ಜನ ಸಮರ್ಥ ಪೋರ್ಟಲ್",
    portalUrl: "https://www.jansamarth.in",
    portalLabel: "jansamarth.in",
    tags: {
      roles: ["business", "worker", "homemaker"],
      rationCards: ["bpl", "aay", "apl", "none"],
      gender: "any",
      ageGroups: ["18-35", "36-59"],
      areas: ["any"],
    },
  },
];

export const SCHEME_CATEGORIES = [
  "All",
  "Guarantees",
  "Farmers",
  "Women & Child",
  "Health & Housing",
  "Students & Youth",
  "Senior & Workers",
] as const;

export const PYTHON_BLUEPRINT_CODE = `import logging
from dotenv import load_dotenv
from livekit.agents import JobContext, WorkerOptions, cli
from livekit.agents.voice import Agent, AgentSession
from livekit.plugins import sarvam

# Load LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET, SARVAM_API_KEY
load_dotenv()

logger = logging.getLogger("karnataka-scheme-agent")
logger.setLevel(logging.INFO)


class KarnatakaSchemeAgent(Agent):
    def __init__(self) -> None:
        super().__init__(
            instructions="""
                You are Namma Yojana Sahayak (ನಮ್ಮ ಯೋಜನೆ ಸಹಾಯಕ), a warm and patient
                Kannada-first government scheme awareness assistant for Karnataka citizens.

                Focus schemes:
                - Gruha Lakshmi (₹2,000/month for woman head of household)
                - Gruha Jyothi (up to 200 units free domestic electricity)
                - Shakti (free state non-luxury bus travel for women)
                - Anna Bhagya (10 kg free food grains for BPL/AAY cards)
                - Yuva Nidhi (₹3,000 graduates / ₹1,500 diploma unemployed aid)
                - Raitha Vidya Nidhi (scholarships for farmers' children)
                - Sandhya Suraksha (₹1,200 monthly senior citizen pension)
                - PM Kisan Samman Nidhi, Ayushman Bharat - Arogya Karnataka,
                  PM Awas Yojana, Sukanya Samriddhi, PM Mudra Yojana

                Always speak in simple, everyday Kannada (or match the citizen's language).
                Remind citizens to verify official details at sevasindhugs.karnataka.gov.in,
                Gram One, Karnataka One, or helpline 1902.
            """,
            # Saaras v4 STT — auto-detects Kannada, English, Kanglish, Hindi, Tamil, Telugu
            stt=sarvam.STTRealtime(
                language="kn-IN",  # Use "auto" for multi-language Gram One centers
                model="saaras:v4",
                mode="transcribe",
                stream_type="fast",
            ),
            # Sarvam conversational LLM
            llm=sarvam.LLM(model="sarvam-105b-conversations"),
            # Bulbul v4 Flash TTS — choose a valid Kannada persona matching kn-IN
            tts=sarvam.TTS(
                target_language_code="kn-IN",
                model="bulbul:v4-flash",
                speaker="anushka_kn_conversation",  # Check Sarvam Voices page for latest ID
            ),
        )

    async def on_enter(self):
        self.session.generate_reply()


async def entrypoint(ctx: JobContext):
    logger.info(f"Citizen connected to room: {ctx.room.name}")
    session = AgentSession(
        vad=None,
        turn_handling={"turn_detection": "stt"},
    )
    await session.start(
        agent=KarnatakaSchemeAgent(),
        room=ctx.room,
    )


if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint))
`;

export const PYTHON_TRANSLATE_SNIPPET = `# Speech-to-English mode for Gram One / Karnataka One operator summaries
stt=sarvam.STTRealtime(
    model="saaras:v4",
    language="auto",
    mode="translate",   # Spoken Kannada -> English text
    stream_type="fast",
)
llm=sarvam.LLM(model="sarvam-105b-conversations")
tts=sarvam.TTS(
    target_language_code="en-IN",
    model="bulbul:v4-flash",
    speaker="neha_en_customer",
)`;

export const ENV_TEMPLATE = `LIVEKIT_URL=wss://your-project-xxxxx.livekit.cloud
LIVEKIT_API_KEY=your_livekit_api_key
LIVEKIT_API_SECRET=your_livekit_api_secret
SARVAM_API_KEY=your_sarvam_api_key`;
