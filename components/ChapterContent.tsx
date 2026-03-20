"use client";

import { useState } from "react";
import VerseViewer from "@/components/VerseViewer";
import AudioPlayer from "@/components/AudioPlayer";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Settings, Type } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface Verse {
    number: number;
    arabic: string;
    translation: string;
}

interface SurahDetail {
    surah_name: string;
    arabic_name: string;
    revelation_type: string;
    total_verses: number;
    audio_url: string;
    surah_number: number;
    verses: Verse[];
}

interface ChapterContentProps {
    surah: SurahDetail;
    prevSurahId: number;
    nextSurahId: number;
}

export default function ChapterContent({ surah, prevSurahId, nextSurahId }: ChapterContentProps) {
    const { t } = useLanguage();
    const [fontSize, setFontSize] = useState(36); // Default 36px (text-4xl approx)
    const [showTranslation, setShowTranslation] = useState(true);
    const [showArabic, setShowArabic] = useState(true);
    const [showSettings, setShowSettings] = useState(false);

    return (
        <div className="min-h-screen bg-[#F4F1EA]">
            {/* Sticky Header */}
            <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/islam" className="p-2 -ml-2 text-gray-600 hover:text-[#2C3E30]">
                        <ArrowLeft size={24} />
                    </Link>

                    <div className="text-center">
                        <h1 className="font-semibold text-[#2C3E30]">{surah.surah_name}</h1>
                        <p className="text-xs text-gray-500">
                            {surah.revelation_type === 'Meccan' ? t('mecca') : surah.revelation_type === 'Medinan' ? t('medina') : surah.revelation_type} • {surah.total_verses} {t('ayahs')}
                        </p>
                    </div>

                    <button
                        onClick={() => setShowSettings(!showSettings)}
                        className={`p-2 rounded-full transition-all active:scale-95 ${showSettings ? "bg-[#2C3E30] text-white" : "text-gray-600 hover:bg-gray-50"}`}
                        title={t('fontSize')}
                    >
                        <Settings size={22} className="sm:w-6 sm:h-6" />
                    </button>
                </div>

                {/* Settings Panel */}
                {showSettings && (
                    <div className="absolute top-16 left-0 right-0 bg-white border-b border-gray-100 shadow-xl p-6 sm:p-8 animate-in slide-in-from-top-2 duration-300">
                        <div className="max-w-3xl mx-auto space-y-6">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <span className="text-sm font-semibold text-[#2C3E30] flex items-center gap-2">
                                    <Type size={18} /> {t('fontSize')}
                                </span>
                                <div className="flex items-center gap-4 flex-1 sm:max-w-xs">
                                    <span className="text-xs text-gray-400">A</span>
                                    <input
                                        type="range"
                                        min="24"
                                        max="60"
                                        value={fontSize}
                                        onChange={(e) => setFontSize(Number(e.target.value))}
                                        className="flex-1 accent-[#2C3E30] h-1.5 rounded-lg appearance-none bg-gray-100 cursor-pointer"
                                    />
                                    <span className="text-xl text-gray-700 font-semibold">A</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-6 pt-2">
                                <label className="flex items-center gap-3 text-sm font-medium text-gray-700 cursor-pointer group">
                                    <div className="relative flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={showArabic}
                                            onChange={(e) => setShowArabic(e.target.checked)}
                                            className="w-5 h-5 rounded border-gray-300 text-[#2C3E30] focus:ring-[#2C3E30] transition-colors"
                                            disabled={!showTranslation}
                                        />
                                    </div>
                                    Arabic
                                </label>
                                <label className="flex items-center gap-3 text-sm font-medium text-gray-700 cursor-pointer group">
                                    <div className="relative flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={showTranslation}
                                            onChange={(e) => setShowTranslation(e.target.checked)}
                                            className="w-5 h-5 rounded border-gray-300 text-[#2C3E30] focus:ring-[#2C3E30] transition-colors"
                                            disabled={!showArabic}
                                        />
                                    </div>
                                    {t('translation')}
                                </label>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">

                {/* Surah Header Card */}
                <div className="bg-white rounded-2xl p-6 sm:p-10 mb-8 text-center shadow-sm border border-gray-100 overflow-hidden">
                    <h2 className="font-arabic text-3xl sm:text-5xl mb-6 text-[#2C3E30] leading-loose">{surah.arabic_name}</h2>
                    <div className="flex justify-center mb-8">
                        <AudioPlayer audioUrl={surah.audio_url} />
                    </div>
                    {surah.surah_number !== 1 && surah.surah_number !== 9 && (
                        <div className="font-arabic text-xl sm:text-3xl text-[#2C3E30]/80 mt-8 mb-2 leading-relaxed">
                            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                        </div>
                    )}
                </div>

                {/* Verses */}
                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 space-y-8">
                    {surah.verses.map((verse: Verse) => (
                        <VerseViewer
                            key={verse.number}
                            verse={verse}
                            surahName={surah.surah_name}
                            surahId={surah.surah_number}
                            fontSize={fontSize}
                            showArabic={showArabic}
                            showTranslation={showTranslation}
                        />

                    ))}
                </div>

                {/* Navigation Footer */}
                <div className="flex flex-col sm:flex-row justify-between gap-4 mt-12">
                    {prevSurahId > 0 ? (
                        <Link
                            href={`/islam/${prevSurahId}`}
                            className="flex items-center justify-center px-6 py-4 bg-white rounded-xl shadow-sm border border-gray-100 text-[#2C3E30] hover:bg-gray-50 active:scale-[0.98] transition-all font-medium"
                        >
                            <ArrowLeft size={20} className="mr-3 text-[#D4A373]" />
                            {t('prevSurah')}
                        </Link>
                    ) : <div className="hidden sm:block" />}

                    {nextSurahId <= 114 ? (
                        <Link
                            href={`/islam/${nextSurahId}`}
                            className="flex items-center justify-center px-6 py-4 bg-white rounded-xl shadow-sm border border-gray-100 text-[#2C3E30] hover:bg-gray-50 active:scale-[0.98] transition-all font-medium"
                        >
                            {t('nextSurah')}
                            <ChevronRight size={20} className="ml-3 text-[#D4A373]" />
                        </Link>
                    ) : <div className="hidden sm:block" />}
                </div>
            </div>
        </div>
    );
}
