"use client";

import { useState, useEffect } from "react";
import { Bookmark, Share2, Copy, Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface Verse {
    number: number;
    arabic: string;
    translation: string;
}

interface VerseViewerProps {
    verse: Verse;
    surahName: string;
    surahId: number;
    audioUrl?: string;
    fontSize?: number;
    showArabic?: boolean;
    showTranslation?: boolean;
}

interface BookmarkData {
    surahName: string;
    verseNumber: number;
    surahId: number;
    timestamp: number;
}

export default function VerseViewer({
    verse,
    surahName,
    surahId,
    fontSize = 36,
    showArabic = true,
    showTranslation = true
}: VerseViewerProps) {
    const { t } = useLanguage();
    const [isBookmarked, setIsBookmarked] = useState(false);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        // Check if bookmarked
        const bookmarks = JSON.parse(localStorage.getItem("quran_bookmarks") || "[]");
        const exists = bookmarks.some(
            (b: BookmarkData) => b.surahName === surahName && b.verseNumber === verse.number
        );
        // Use a timeout to avoid synchronous setState warning in some environments
        const timeout = setTimeout(() => setIsBookmarked(exists), 0);
        return () => clearTimeout(timeout);
    }, [surahName, verse.number]);

    const toggleBookmark = () => {
        const bookmarks = JSON.parse(localStorage.getItem("quran_bookmarks") || "[]");
        if (isBookmarked) {
            const newBookmarks = bookmarks.filter(
                (b: BookmarkData) => !(b.surahName === surahName && b.verseNumber === verse.number)
            );
            localStorage.setItem("quran_bookmarks", JSON.stringify(newBookmarks));
            setIsBookmarked(false);
        } else {
            bookmarks.push({
                surahName,
                surahId,
                verseNumber: verse.number,
                timestamp: Date.now()
            });
            localStorage.setItem("quran_bookmarks", JSON.stringify(bookmarks));
            setIsBookmarked(true);
        }
    };

    const copyVerse = () => {
        const text = `${verse.arabic}\n\n${verse.translation}\n(${surahName}: ${verse.number})`;
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const shareVerse = async () => {
        const text = `${verse.arabic}\n\n${verse.translation}\n(${surahName}: ${verse.number})`;
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Quran - ${surahName}:${verse.number}`,
                    text: text,
                    url: window.location.href,
                });
            } catch (err) {
                console.error("Share failed:", err);
            }
        } else {
            copyVerse();
        }
    };

    return (
        <div className="py-8 border-b border-gray-100 last:border-0 group">
            {/* Functionality Bar */}
            <div className="flex items-center justify-between mb-8 sm:mb-6">
                <span className="w-10 h-10 flex items-center justify-center bg-[#F4F1EA] text-[#2C3E30] rounded-full text-sm font-bold shadow-sm">
                    {verse.number}
                </span>
                <div className="flex gap-1 sm:gap-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300">
                    <button
                        onClick={toggleBookmark}
                        className={`p-2.5 sm:p-2 rounded-full hover:bg-gray-100 active:scale-90 transition-all ${isBookmarked ? "text-[#D4A373]" : "text-gray-400"
                            }`}
                        title={t('bookmarks')}
                    >
                        <Bookmark size={20} className="sm:w-[18px] sm:h-[18px]" fill={isBookmarked ? "currentColor" : "none"} />
                    </button>
                    <button
                        onClick={copyVerse}
                        className="p-2.5 sm:p-2 rounded-full hover:bg-gray-100 active:scale-90 text-gray-400 transition-all"
                        title="Copy"
                    >
                        {copied ? <Check size={20} className="sm:w-[18px] sm:h-[18px] text-green-600" /> : <Copy size={20} className="sm:w-[18px] sm:h-[18px]" />}
                    </button>
                    <button
                        onClick={shareVerse}
                        className="p-2.5 sm:p-2 rounded-full hover:bg-gray-100 active:scale-90 text-gray-400 transition-all"
                        title="Share"
                    >
                        <Share2 size={20} className="sm:w-[18px] sm:h-[18px]" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
                {showArabic && (
                    <p
                        className="font-arabic text-right leading-[2.5] text-[#2C3E30]"
                        style={{ fontSize: `${fontSize}px` }}
                    >
                        {verse.arabic}
                    </p>
                )}
                {showTranslation && (
                    <p className="text-lg text-[#5C6B5F] leading-relaxed">
                        {verse.translation}
                    </p>
                )}
            </div>
        </div>
    );
}
