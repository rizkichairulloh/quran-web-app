"use client";

import { useLanguage } from "@/lib/i18n/context";

export default function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage();

    return (
        <div className="absolute top-4 right-4 z-50 bg-white/80 backdrop-blur-sm rounded-full shadow-sm border border-gray-200 p-1 flex items-center">
            <button
                onClick={() => setLanguage('id')}
                className={`px-3 py-1 text-[10px] sm:text-xs font-medium rounded-full transition-all ${language === 'id'
                        ? 'bg-[#2C3E30] text-white'
                        : 'text-gray-500 hover:text-[#2C3E30]'
                    }`}
            >
                ID
            </button>
            <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-[10px] sm:text-xs font-medium rounded-full transition-all ${language === 'en'
                        ? 'bg-[#2C3E30] text-white'
                        : 'text-gray-500 hover:text-[#2C3E30]'
                    }`}
            >
                EN
            </button>
        </div>
    );
}
