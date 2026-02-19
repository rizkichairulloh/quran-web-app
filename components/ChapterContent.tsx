"use client";

import { useState } from "react";
import VerseViewer from "@/components/VerseViewer";
import AudioPlayer from "@/components/AudioPlayer";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Settings, Type } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface ChapterContentProps {
    surah: any;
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
        <main className="min-h-screen bg-[#F4F1EA]">
            {/* Sticky Header */}
            <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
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
                        className={`p-2 rounded-full transition-colors ${showSettings ? "bg-gray-100 text-[#2C3E30]" : "text-gray-600 hover:bg-gray-50"}`}
                        title={t('fontSize')}
                    >
                        <Settings size={24} />
                    </button>
                </div>

                {/* Settings Panel */}
                {showSettings && (
                    <div className="absolute top-16 left-0 right-0 bg-white border-b border-gray-100 shadow-lg p-4 animate-in slide-in-from-top-2">
                        <div className="max-w-4xl mx-auto space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                    <Type size={16} /> {t('fontSize')}
                                </span>
                                <input
                                    type="range"
                                    min="24"
                                    max="60"
                                    value={fontSize}
                                    onChange={(e) => setFontSize(Number(e.target.value))}
                                    className="w-32 md:w-48 accent-[#2C3E30]"
                                />
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="flex items-center gap-2 text-sm text-gray-700">
                                    <input
                                        type="checkbox"
                                        checked={showArabic}
                                        onChange={(e) => setShowArabic(e.target.checked)}
                                        className="rounded text-[#2C3E30] focus:ring-[#2C3E30]"
                                        disabled={!showTranslation} // Prevent hiding both
                                    />
                                    Arabic
                                </label>
                                <label className="flex items-center gap-2 text-sm text-gray-700">
                                    <input
                                        type="checkbox"
                                        checked={showTranslation}
                                        onChange={(e) => setShowTranslation(e.target.checked)}
                                        className="rounded text-[#2C3E30] focus:ring-[#2C3E30]"
                                        disabled={!showArabic} // Prevent hiding both
                                    />
                                    {t('translation')}
                                </label>
                            </div>
                        </div>
                    </div>
                )}
            </header>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-4 py-8 pb-32">

                {/* Surah Header Card */}
                <div className="bg-white rounded-2xl p-8 mb-8 text-center shadow-sm border border-gray-100">
                    <h2 className="font-arabic text-4xl mb-4 text-[#2C3E30]">{surah.arabic_name}</h2>
                    <div className="flex justify-center mb-6">
                        <AudioPlayer audioUrl={surah.audio_url} />
                    </div>
                    {surah.surah_number !== 1 && surah.surah_number !== 9 && (
                        <div className="font-arabic text-2xl text-[#2C3E30]/80 mt-8 mb-2">
                            بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
                        </div>
                    )}
                </div>

                {/* Verses */}
                <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 space-y-8">
                    {surah.verses.map((verse: any) => (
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
                <div className="flex justify-between mt-8">
                    {prevSurahId > 0 ? (
                        <Link
                            href={`/islam/${prevSurahId}`}
                            className="flex items-center px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100 text-[#2C3E30] hover:bg-gray-50 transition-colors"
                        >
                            <ArrowLeft size={18} className="mr-2" />
                            {t('prevSurah')}
                        </Link>
                    ) : <div />}

                    {nextSurahId <= 114 ? (
                        <Link
                            href={`/islam/${nextSurahId}`}
                            className="flex items-center px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100 text-[#2C3E30] hover:bg-gray-50 transition-colors"
                        >
                            {t('nextSurah')}
                            <ChevronRight size={18} className="ml-2" />
                        </Link>
                    ) : <div />}
                </div>
            </div>
        </main>
    );
}
