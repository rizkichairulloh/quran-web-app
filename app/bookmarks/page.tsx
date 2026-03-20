"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface Bookmark {
    surahName: string;
    surahId: number;
    verseNumber: number;
    timestamp: number;
}

export default function BookmarksPage() {
    const { t } = useLanguage();
    const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("quran_bookmarks") || "[]");
        const timeout = setTimeout(() => {
            setBookmarks(saved.sort((a: Bookmark, b: Bookmark) => b.timestamp - a.timestamp));
        }, 0);
        return () => clearTimeout(timeout);
    }, []);

    const removeBookmark = (surahName: string, verseNumber: number) => {
        const newBookmarks = bookmarks.filter(
            (b) => !(b.surahName === surahName && b.verseNumber === verseNumber)
        );
        localStorage.setItem("quran_bookmarks", JSON.stringify(newBookmarks));
        setBookmarks(newBookmarks);
    };

    return (
        <main className="min-h-screen bg-[#F4F1EA] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-8">
                <div className="flex items-center gap-4">
                    <Link href="/islam" className="p-2 -ml-2 text-gray-600 hover:text-[#2C3E30]">
                        <ArrowLeft size={24} />
                    </Link>
                    <h1 className="text-3xl font-bold text-[#2C3E30]">{t('myBookmarks')}</h1>
                </div>

                {bookmarks.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <p className="text-gray-500 mb-4">{t('noBookmarks')}</p>
                        <Link
                            href="/islam"
                            className="inline-flex items-center justify-center px-6 py-2 text-sm font-medium text-white bg-[#2C3E30] rounded-full hover:bg-[#3A5240] transition-colors"
                        >
                            {t('startReading')}
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {bookmarks.map((bookmark) => (
                            <div
                                key={`${bookmark.surahName}-${bookmark.verseNumber}`}
                                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-all"
                            >
                                <div>
                                    <h3 className="font-semibold text-[#2C3E30] text-lg">
                                        {bookmark.surahName} : {bookmark.verseNumber}
                                    </h3>
                                    <p className="text-xs text-gray-400 mt-1">
                                        {t('addedOn')} {new Date(bookmark.timestamp).toLocaleDateString()}
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Link
                                        href={`/islam/${bookmark.surahId}`}
                                        className="text-sm text-[#D4A373] hover:underline"
                                    >
                                        {t('read')}
                                    </Link>
                                    <button
                                        onClick={() => removeBookmark(bookmark.surahName, bookmark.verseNumber)}
                                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                        title={t('remove')}
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
