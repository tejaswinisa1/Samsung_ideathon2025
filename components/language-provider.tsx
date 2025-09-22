"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

type Language = "en" | "hi" | "kn"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.households": "Households",
    "nav.agents": "Agents",
    "nav.ivr": "IVR Simulator",
    "nav.explain": "Explainability",
    "nav.flowchart": "Flowchart",
    "nav.settings": "Settings",
    "nav.reports": "Reports",

    // Landing Page
    "hero.title": "If cities can have Smart Systems, villages deserve a Digital Sarpanch.",
    "hero.subtitle": "AI-powered governance for rural empowerment across India",
    "hero.cta": "Launch Demo",
    "features.farming": "Smart Farming",
    "features.education": "Education Support",
    "features.welfare": "Welfare Management",
    "features.market": "Market Access",
    "features.edge": "Edge Computing",

    // Dashboard
    "dashboard.title": "Village Dashboard",
    "dashboard.households": "Households Onboarded",
    "dashboard.alerts": "Active Alerts",
    "dashboard.dropout": "Dropout Risk",
    "dashboard.water": "Water Saved Est.",
    "dashboard.response": "Avg Response Time",
    "dashboard.online": "Online",
    "dashboard.offline": "Offline",

    // Common
    "common.loading": "Loading...",
    "common.save": "Save",
    "common.cancel": "Cancel",
    "common.edit": "Edit",
    "common.delete": "Delete",
    "common.view": "View",
  },
  hi: {
    // Navigation
    "nav.dashboard": "डैशबोर्ड",
    "nav.households": "परिवार",
    "nav.agents": "एजेंट",
    "nav.ivr": "आईवीआर सिमुलेटर",
    "nav.explain": "व्याख्या",
    "nav.flowchart": "फ्लोचार्ट",
    "nav.settings": "सेटिंग्स",
    "nav.reports": "रिपोर्ट",

    // Landing Page
    "hero.title": "यदि शहरों में स्मार्ट सिस्टम हो सकते हैं, तो गांवों को डिजिटल सरपंच मिलना चाहिए।",
    "hero.subtitle": "भारत भर में ग्रामीण सशक्तिकरण के लिए एआई-संचालित शासन",
    "hero.cta": "डेमो शुरू करें",
    "features.farming": "स्मार्ट खेती",
    "features.education": "शिक्षा सहायता",
    "features.welfare": "कल्याण प्रबंधन",
    "features.market": "बाजार पहुंच",
    "features.edge": "एज कंप्यूटिंग",

    // Dashboard
    "dashboard.title": "गांव डैशबोर्ड",
    "dashboard.households": "पंजीकृत परिवार",
    "dashboard.alerts": "सक्रिय अलर्ट",
    "dashboard.dropout": "ड्रॉपआउट जोखिम",
    "dashboard.water": "पानी की बचत अनुमान",
    "dashboard.response": "औसत प्रतिक्रिया समय",
    "dashboard.online": "ऑनलाइन",
    "dashboard.offline": "ऑफलाइन",

    // Common
    "common.loading": "लोड हो रहा है...",
    "common.save": "सेव करें",
    "common.cancel": "रद्द करें",
    "common.edit": "संपादित करें",
    "common.delete": "हटाएं",
    "common.view": "देखें",
  },
  kn: {
    // Navigation
    "nav.dashboard": "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "nav.households": "ಕುಟುಂಬಗಳು",
    "nav.agents": "ಏಜೆಂಟ್‌ಗಳು",
    "nav.ivr": "ಐವಿಆರ್ ಸಿಮ್ಯುಲೇಟರ್",
    "nav.explain": "ವಿವರಣೆ",
    "nav.flowchart": "ಫ್ಲೋಚಾರ್ಟ್",
    "nav.settings": "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    "nav.reports": "ವರದಿಗಳು",

    // Landing Page
    "hero.title": "ನಗರಗಳಿಗೆ ಸ್ಮಾರ್ಟ್ ಸಿಸ್ಟಮ್‌ಗಳಿದ್ದರೆ, ಹಳ್ಳಿಗಳಿಗೆ ಡಿಜಿಟಲ್ ಸರ್ಪಂಚ್ ಅರ್ಹವಾಗಿದೆ.",
    "hero.subtitle": "ಭಾರತದಾದ್ಯಂತ ಗ್ರಾಮೀಣ ಸಬಲೀಕರಣಕ್ಕಾಗಿ ಎಐ-ಚಾಲಿತ ಆಡಳಿತ",
    "hero.cta": "ಡೆಮೋ ಪ್ರಾರಂಭಿಸಿ",
    "features.farming": "ಸ್ಮಾರ್ಟ್ ಕೃಷಿ",
    "features.education": "ಶಿಕ್ಷಣ ಬೆಂಬಲ",
    "features.welfare": "ಕಲ್ಯಾಣ ನಿರ್ವಹಣೆ",
    "features.market": "ಮಾರುಕಟ್ಟೆ ಪ್ರವೇಶ",
    "features.edge": "ಎಡ್ಜ್ ಕಂಪ್ಯೂಟಿಂಗ್",

    // Dashboard
    "dashboard.title": "ಹಳ್ಳಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    "dashboard.households": "ನೋಂದಾಯಿತ ಕುಟುಂಬಗಳು",
    "dashboard.alerts": "ಸಕ್ರಿಯ ಎಚ್ಚರಿಕೆಗಳು",
    "dashboard.dropout": "ಡ್ರಾಪ್‌ಔಟ್ ಅಪಾಯ",
    "dashboard.water": "ನೀರಿನ ಉಳಿತಾಯ ಅಂದಾಜು",
    "dashboard.response": "ಸರಾಸರಿ ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ",
    "dashboard.online": "ಆನ್‌ಲೈನ್",
    "dashboard.offline": "ಆಫ್‌ಲೈನ್",

    // Common
    "common.loading": "ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    "common.save": "ಉಳಿಸಿ",
    "common.cancel": "ರದ್ದುಮಾಡಿ",
    "common.edit": "ಸಂಪಾದಿಸಿ",
    "common.delete": "ಅಳಿಸಿ",
    "common.view": "ವೀಕ್ಷಿಸಿ",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)[typeof language]] || key
  }

  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
