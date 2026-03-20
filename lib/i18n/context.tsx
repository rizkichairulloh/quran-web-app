"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language } from './translations';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: keyof typeof translations['id']) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('id');
    // const [mounted, setMounted] = useState(false); // Removed to allow SSR

    useEffect(() => {
        // Determine language from browser or localStorage if available
        const savedLang = localStorage.getItem('quran_app_language') as Language;
        if (savedLang && (savedLang === 'id' || savedLang === 'en')) {
            const timeout = setTimeout(() => setLanguage(savedLang), 0);
            return () => clearTimeout(timeout);
        }
        // setMounted(true);
    }, []);

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem('quran_app_language', lang);
    };

    const t = (key: keyof typeof translations['id']) => {
        return translations[language][key] || key;
    };

    // Always output the provider so that server components/prerendering works.
    // The initial render will always be 'id'. Logic in useEffect handles client-side switch.
    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
