import { LanguageCode } from "../types";

export interface UiTranslations {
  nav: {
    home: string;
    schemes: string;
    eligibility: string;
    centers: string;
    liveVoice: string;
    askChatbot: string;
  };
  bar: {
    portalLabel: string;
    languageLabel: string;
    translateText: string;
    helpline: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  services: {
    kicker: string;
    title: string;
    guaranteeTitle: string;
  };
}

export const UI_TRANSLATIONS: Record<Exclude<LanguageCode, "auto">, UiTranslations> = {
  "kn-IN": {
    nav: {
      home: "ಮುಖಪುಟ",
      schemes: "ಯೋಜನೆಗಳು",
      eligibility: "ಅರ್ಹತೆ",
      centers: "ಕೇಂದ್ರಗಳು",
      liveVoice: "ಧ್ವನಿ ಸಹಾಯಕ",
      askChatbot: "ಚಾಟ್‌ಬಾಟ್",
    },
    bar: {
      portalLabel: "ಕರ್ನಾಟಕ ನಾಗರಿಕ ಯೋಜನೆ ಮಾಹಿತಿ ಪೋರ್ಟಲ್",
      languageLabel: "ಭಾಷೆ / Translate",
      translateText: "ಪಠ್ಯ ಭಾಷಾಂತರ",
      helpline: "ಸಹಾಯವಾಣಿ: 1902",
    },
    hero: {
      kicker: "ಸಾರ್ವಜನಿಕ ಕಲ್ಯಾಣ ಮಾರ್ಗದರ್ಶಿ · ಕನ್ನಡ ಪ್ರಥಮ",
      title: "ನಮ್ಮ ಯೋಜನೆ: ಕರ್ನಾಟಕದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶಿ",
      subtitle:
        "ಕರ್ನಾಟಕದ ಪಂಚ ಗ್ಯಾರಂಟಿಗಳು, ರೈತ ನೆರವು, ಆರೋಗ್ಯ ವಿಮೆ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಸಮೀಪದ ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರಗಳ ಮಾಹಿತಿಯನ್ನು 11 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಸುಲಭವಾಗಿ ತಿಳಿಯಿರಿ.",
      primaryCta: "ಧ್ವನಿ ಚಾಟ್‌ಬಾಟ್ ತೆರೆಯಿರಿ",
      secondaryCta: "ಯೋಜನೆಗಳ ಪಟ್ಟಿ ನೋಡಿ",
    },
    services: {
      kicker: "ನಾಗರಿಕ ಸೇವೆಗಳು",
      title: "ಪೋರ್ಟಲ್ ಸೇವೆಗಳ ಸೂಚ್ಯಂಕ",
      guaranteeTitle: "ಪ್ರಮುಖ ಕುಟುಂಬ ಸೌಲಭ್ಯಗಳು",
    },
  },
  "en-IN": {
    nav: {
      home: "Home",
      schemes: "Schemes",
      eligibility: "Eligibility",
      centers: "Centers",
      liveVoice: "Live Voice",
      askChatbot: "Ask Chatbot",
    },
    bar: {
      portalLabel: "Karnataka Citizen Scheme Awareness Portal",
      languageLabel: "Language / Translate",
      translateText: "Translate Text",
      helpline: "Helpline: 1902",
    },
    hero: {
      kicker: "Public Welfare Guide · Kannada First",
      title: "Namma Yojana: Karnataka Government Scheme Voice Guide",
      subtitle:
        "A structured civic portal to explore Karnataka's Five Guarantees, check eligibility, locate nearby Gram One or Karnataka One centers, translate live speech across 11 Indian languages, and prepare application documents.",
      primaryCta: "Launch Voice Chatbot",
      secondaryCta: "View Schemes Index",
    },
    services: {
      kicker: "Citizen Services",
      title: "Portal Directory",
      guaranteeTitle: "Key Household Benefits",
    },
  },
  "hi-IN": {
    nav: {
      home: "होम",
      schemes: "योजनाएँ",
      eligibility: "पात्रता",
      centers: "केंद्र",
      liveVoice: "लाइव वॉइस",
      askChatbot: "चैटबॉट",
    },
    bar: {
      portalLabel: "कर्नाटक नागरिक कल्याण योजना पोर्टल",
      languageLabel: "भाषा / अनुवाद",
      translateText: "पाठ अनुवाद",
      helpline: "हेल्पलाइन: 1902",
    },
    hero: {
      kicker: "लोक कल्याण मार्गदर्शिका",
      title: "नम्म योजना: कर्नाटक सरकारी योजनाओं का वॉइस गाइड",
      subtitle:
        "कर्नाटक की पाँच गारंटी, किसान सहायता, स्वास्थ्य बीमा, छात्रवृत्ति और नजदीकी ग्राम वन / कर्नाटक वन केंद्रों की जानकारी 11 भारतीय भाषाओं में सरल रूप से प्राप्त करें।",
      primaryCta: "वॉइस चैटबॉट शुरू करें",
      secondaryCta: "सभी योजनाएँ देखें",
    },
    services: {
      kicker: "नागरिक सेवाएँ",
      title: "पोर्टल निर्देशिका",
      guaranteeTitle: "प्रमुख पारिवारिक लाभ",
    },
  },
  "ta-IN": {
    nav: {
      home: "முகப்பு",
      schemes: "திட்டங்கள்",
      eligibility: "தகுதி",
      centers: "மையங்கள்",
      liveVoice: "குரல் உதவி",
      askChatbot: "கேளுங்கள்",
    },
    bar: {
      portalLabel: "கர்நாடக குடிமக்கள் நலத்திட்ட போர்டல்",
      languageLabel: "மொழி / மொழிபெயர்",
      translateText: "உரை மொழிபெயர்ப்பு",
      helpline: "உதவி எண்: 1902",
    },
    hero: {
      kicker: "மக்கள் நல வழிகாட்டி",
      title: "நம்ம யோஜனா: கர்நாடக அரசு திட்ட குரல் வழிகாட்டி",
      subtitle:
        "கர்நாடகத்தின் ஐந்து உத்தரவாதத் திட்டங்கள், விவசாய உதவி, மருத்துவக் காப்பீடு மற்றும் அருகிலுள்ள கிராம் ஒன் மையங்களை 11 இந்திய மொழிகளில் எளிதாக அறியலாம்.",
      primaryCta: "குரல் சாட்பாட் திற",
      secondaryCta: "திட்டங்களைப் பார்க்க",
    },
    services: {
      kicker: "குடிமக்கள் சேவைகள்",
      title: "போர்டல் சேவைகள்",
      guaranteeTitle: "முக்கிய குடும்ப நலன்கள்",
    },
  },
  "te-IN": {
    nav: {
      home: "హోమ్",
      schemes: "పథకాలు",
      eligibility: "అర్హత",
      centers: "కేంద్రాలు",
      liveVoice: "లైవ్ వాయిస్",
      askChatbot: "చాట్‌బాట్",
    },
    bar: {
      portalLabel: "కర్ణాటక పౌర సంక్షేమ పథకాల పోర్టల్",
      languageLabel: "భాష / అనువాదం",
      translateText: "టెక్స్ట్ అనువాదం",
      helpline: "హెల్ప్‌లైన్: 1902",
    },
    hero: {
      kicker: "ప్రజా సంక్షేమ మార్గదర్శి",
      title: "నమ్మ యోజన: కర్ణాటక ప్రభుత్వ పథకాల వాయిస్ గైడ్",
      subtitle:
        "కర్ణాటక ఐదు గ్యారెంటీలు, రైతు సహాయం, ఆరోగ్య బీమా మరియు సమీప గ్రామ వన్ కేంద్రాల వివరాలను 11 భారతీయ భాషల్లో సులభంగా తెలుసుకోండి.",
      primaryCta: "వాయిస్ చాట్‌బాట్ తెరవండి",
      secondaryCta: "పథకాల జాబితా చూడండి",
    },
    services: {
      kicker: "పౌర సేవలు",
      title: "పోర్టల్ డైరెక్టరీ",
      guaranteeTitle: "ముఖ్య కుటుంబ ప్రయోజనాలు",
    },
  },
  "ml-IN": {
    nav: {
      home: "ഹോം",
      schemes: "പദ്ധതികൾ",
      eligibility: "യോഗ്യത",
      centers: "കേന്ദ്രങ്ങൾ",
      liveVoice: "വോയ്‌സ് സഹായി",
      askChatbot: "ചാറ്റ്ബോട്ട്",
    },
    bar: {
      portalLabel: "കർണാടക പൗരക്ഷേമ പദ്ധതി പോർട്ടൽ",
      languageLabel: "ഭാഷ / വിവർത്തനം",
      translateText: "വിവർത്തനം ചെയ്യുക",
      helpline: "ഹെൽപ്പ്‌ലൈൻ: 1902",
    },
    hero: {
      kicker: "പൊതുജന ക്ഷേമ ഗൈഡ്",
      title: "നമ്മ യോജന: കർണാടക സർക്കാർ പദ്ധതി വോയ്‌സ് ഗൈഡ്",
      subtitle:
        "കർണാടകത്തിലെ അഞ്ച് ഗ്യാരണ്ടി പദ്ധതികൾ, കർഷക സഹായം, ആരോഗ്യ ഇൻഷുറൻസ്, അടുത്തുള്ള ഗ്രാം വൺ കേന്ദ്രങ്ങൾ എന്നിവ 11 ഇന്ത്യൻ ഭാഷകളിൽ എളുപ്പത്തിൽ അറിയൂ.",
      primaryCta: "വോയ്‌സ് ചാറ്റ്ബോട്ട് തുറക്കുക",
      secondaryCta: "പദ്ധതികൾ കാണുക",
    },
    services: {
      kicker: "പൗര സേവനങ്ങൾ",
      title: "പോർട്ടൽ ഡയറക്ടറി",
      guaranteeTitle: "പ്രധാന കുടുംബ ആനുകൂല്യങ്ങൾ",
    },
  },
  "mr-IN": {
    nav: {
      home: "मुख्यपृष्ठ",
      schemes: "योजना",
      eligibility: "पात्रता",
      centers: "केंद्रे",
      liveVoice: "व्हॉइस सहाय्य",
      askChatbot: "चॅटबॉट",
    },
    bar: {
      portalLabel: "कर्नाटक नागरिक कल्याण योजना पोर्टल",
      languageLabel: "भाषा / भाषांतर",
      translateText: "मजकूर भाषांतर",
      helpline: "हेल्पलाइन: 1902",
    },
    hero: {
      kicker: "लोककल्याण मार्गदर्शक",
      title: "नम्म योजना: कर्नाटक सरकारी योजना व्हॉइस मार्गदर्शक",
      subtitle:
        "कर्नाटकच्या पाच गॅरंटी योजना, शेतकरी मदत, आरोग्य विमा आणि जवळची ग्राम वन केंद्रे यांची माहिती ११ भारतीय भाषांमध्ये सोप्या पद्धतीने मिळवा.",
      primaryCta: "व्हॉइस चॅटबॉट सुरू करा",
      secondaryCta: "सर्व योजना पहा",
    },
    services: {
      kicker: "नागरिक सेवा",
      title: "पोर्टल निर्देशिका",
      guaranteeTitle: "प्रमुख कौटुंबिक लाभ",
    },
  },
  "bn-IN": {
    nav: {
      home: "হোম",
      schemes: "প্রকল্প",
      eligibility: "যোগ্যতা",
      centers: "কেন্দ্র",
      liveVoice: "ভয়েস সহায়তা",
      askChatbot: "চ্যাটবট",
    },
    bar: {
      portalLabel: "কর্ণাটক নাগরিক কল্যাণ প্রকল্প পোর্টাল",
      languageLabel: "ভাষা / অনুবাদ",
      translateText: "লেখা অনুবাদ",
      helpline: "হেল্পলাইন: 1902",
    },
    hero: {
      kicker: "জনকল্যাণ নির্দেশিকা",
      title: "নম্ম যোজনা: কর্ণাটক সরকারি প্রকল্প ভয়েস গাইড",
      subtitle:
        "কর্ণাটকের পাঁচটি গ্যারান্টি, কৃষক সহায়তা, স্বাস্থ্য বিমা ও নিকটবর্তী গ্রাম ওয়ান কেন্দ্রের তথ্য ১১টি ভারতীয় ভাষায় সহজে জানুন।",
      primaryCta: "ভয়েস চ্যাটবট খুলুন",
      secondaryCta: "প্রকল্পের তালিকা দেখুন",
    },
    services: {
      kicker: "নাগরিক পরিষেবা",
      title: "পোর্টাল ডিরেক্টরি",
      guaranteeTitle: "প্রধান পারিবারিক সুবিধা",
    },
  },
  "gu-IN": {
    nav: {
      home: "હોમ",
      schemes: "યોજનાઓ",
      eligibility: "પાત્રતા",
      centers: "કેન્દ્રો",
      liveVoice: "વોઇસ સહાય",
      askChatbot: "ચેટબોટ",
    },
    bar: {
      portalLabel: "કર્ણાટક નાગરિક કલ્યાણ યોજના પોર્ટલ",
      languageLabel: "ભાષા / અનુવાદ",
      translateText: "ટેક્સ્ટ અનુવાદ",
      helpline: "હેલ્પલાઇન: 1902",
    },
    hero: {
      kicker: "જાહેર કલ્યાણ માર્ગદર્શિકા",
      title: "નમ્મ યોજના: કર્ણાટક સરકારી યોજના વોઇસ ગાઇડ",
      subtitle:
        "કર્ણાટકની પાંચ ગેરંટી, ખેડૂત સહાય, આરોગ્ય વીમો અને નજીકના ગ્રામ વન કેન્દ્રોની માહિતી ૧૧ ભારતીય ભાષાઓમાં સરળતાથી મેળવો.",
      primaryCta: "વોઇસ ચેટબોટ ખોલો",
      secondaryCta: "બધી યોજનાઓ જુઓ",
    },
    services: {
      kicker: "નાગરિક સેવાઓ",
      title: "પોર્ટલ ડિરેક્ટરી",
      guaranteeTitle: "મુખ્ય કુટુંબ લાભો",
    },
  },
  "pa-IN": {
    nav: {
      home: "ਹੋਮ",
      schemes: "ਸਕੀਮਾਂ",
      eligibility: "ਯੋਗਤਾ",
      centers: "ਕੇਂਦਰ",
      liveVoice: "ਵੌਇਸ ਸਹਾਇਤਾ",
      askChatbot: "ਚੈਟਬੋਟ",
    },
    bar: {
      portalLabel: "ਕਰਨਾਟਕ ਨਾਗਰਿਕ ਭਲਾਈ ਸਕੀਮ ਪੋਰਟਲ",
      languageLabel: "ਭਾਸ਼ਾ / ਅਨੁਵਾਦ",
      translateText: "ਟੈਕਸਟ ਅਨੁਵਾਦ",
      helpline: "ਹੈਲਪਲਾਈਨ: 1902",
    },
    hero: {
      kicker: "ਲੋਕ ਭਲਾਈ ਗਾਈਡ",
      title: "ਨੰਮ ਯੋਜਨਾ: ਕਰਨਾਟਕ ਸਰਕਾਰੀ ਸਕੀਮ ਵੌਇਸ ਗਾਈਡ",
      subtitle:
        "ਕਰਨਾਟਕ ਦੀਆਂ ਪੰਜ ਗਾਰੰਟੀਆਂ, ਕਿਸਾਨ ਸਹਾਇਤਾ, ਸਿਹਤ ਬੀਮਾ ਅਤੇ ਨੇੜਲੇ ਗ੍ਰਾਮ ਵਨ ਕੇਂਦਰਾਂ ਦੀ ਜਾਣਕਾਰੀ 11 ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਆਸਾਨੀ ਨਾਲ ਪ੍ਰਾਪਤ ਕਰੋ।",
      primaryCta: "ਵੌਇਸ ਚੈਟਬੋਟ ਖੋਲ੍ਹੋ",
      secondaryCta: "ਸਾਰੀਆਂ ਸਕੀਮਾਂ ਵੇਖੋ",
    },
    services: {
      kicker: "ਨਾਗਰਿਕ ਸੇਵਾਵਾਂ",
      title: "ਪੋਰਟਲ ਡਾਇਰੈਕਟਰੀ",
      guaranteeTitle: "ਮੁੱਖ ਪਰਿਵਾਰਕ ਲਾਭ",
    },
  },
  "or-IN": {
    nav: {
      home: "ହୋମ୍",
      schemes: "ଯୋଜନା",
      eligibility: "ଯୋଗ୍ୟତା",
      centers: "କେନ୍ଦ୍ର",
      liveVoice: "ଭଏସ୍ ସହାୟତା",
      askChatbot: "ଚାଟବଟ୍",
    },
    bar: {
      portalLabel: "କର୍ଣ୍ଣାଟକ ନାଗରିକ କଲ୍ୟାଣ ଯୋଜନା ପୋର୍ଟାଲ୍",
      languageLabel: "ଭାଷା / ଅନୁବାଦ",
      translateText: "ପାଠ୍ୟ ଅନୁବାଦ",
      helpline: "ହେଲ୍ପଲାଇନ୍: 1902",
    },
    hero: {
      kicker: "ଜନକଲ୍ୟାଣ ମାର୍ଗଦର୍ଶିକା",
      title: "ନମ୍ମ ଯୋଜନା: କର୍ଣ୍ଣାଟକ ସରକାରୀ ଯୋଜନା ଭଏସ୍ ଗାଇଡ୍",
      subtitle:
        "କର୍ଣ୍ଣାଟକର ପାଞ୍ଚୋଟି ଗ୍ୟାରେଣ୍ଟି, କୃଷକ ସହାୟତା, ସ୍ୱାସ୍ଥ୍ୟ ବୀମା ଏବଂ ନିକଟସ୍ଥ ଗ୍ରାମ ୱାନ୍ କେନ୍ଦ୍ରଗୁଡ଼ିକର ସୂଚନା ୧୧ଟି ଭାରତୀୟ ଭାଷାରେ ସହଜରେ ଜାଣନ୍ତୁ।",
      primaryCta: "ଭଏସ୍ ଚାଟବଟ୍ ଖୋଲନ୍ତୁ",
      secondaryCta: "ସମସ୍ତ ଯୋଜନା ଦେଖନ୍ତୁ",
    },
    services: {
      kicker: "ନାଗରିକ ସେବା",
      title: "ପୋର୍ଟାଲ୍ ଡିରେକ୍ଟୋରୀ",
      guaranteeTitle: "ମୁଖ୍ୟ ପାରିବାରିକ ଲାଭ",
    },
  },
};

export function getUiText(lang: LanguageCode): UiTranslations {
  if (lang === "auto") return UI_TRANSLATIONS["kn-IN"];
  return UI_TRANSLATIONS[lang] ?? UI_TRANSLATIONS["kn-IN"];
}
