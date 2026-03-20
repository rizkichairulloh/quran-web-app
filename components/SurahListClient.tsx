"use client";

import { useState } from "react";
import SurahCard from "./SurahCard";
import { Search } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

interface Surah {
    id: number;
    name: string;
    arabic_name: string;
    total_verses: number;
    revelation_type: string;
}

export default function SurahListClient({ surahs }: { surahs: Surah[] }) {
    const { t } = useLanguage();
    const [searchQuery, setSearchQuery] = useState("");
    const [filterType, setFilterType] = useState<"All" | "Meccan" | "Medinan">("All");

    const filteredSurahs = surahs.filter((surah) => {
        const matchesSearch =
            surah.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            String(surah.id).includes(searchQuery);
        const matchesFilter =
            filterType === "All" || surah.revelation_type === filterType;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold text-[#2C3E30]">{t('surahListTitle')}</h1>
                <p className="text-[#5C6B5F]">{t('selectSurah')}</p>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                        type="text"
                        placeholder={t('searchSurah')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#2C3E30] focus:ring-1 focus:ring-[#2C3E30] outline-none transition-all placeholder:text-gray-400 shadow-sm"
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-hide">
                    <button
                        onClick={() => setFilterType("All")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${filterType === "All"
                            ? "bg-[#2C3E30] text-white shadow-md"
                            : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-[#2C3E30]/20"
                            }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilterType("Meccan")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${filterType === "Meccan"
                            ? "bg-[#2C3E30] text-white shadow-md"
                            : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-[#2C3E30]/20"
                            }`}
                    >
                        {t('mecca')}
                    </button>
                    <button
                        onClick={() => setFilterType("Medinan")}
                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${filterType === "Medinan"
                            ? "bg-[#2C3E30] text-white shadow-md"
                            : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-[#2C3E30]/20"
                            }`}
                    >
                        {t('medina')}
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {filteredSurahs.map((surah) => (
                    <SurahCard key={surah.id} surah={surah} />
                ))}
            </div>

            {filteredSurahs.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    No surahs found matching your criteria.
                </div>
            )}
        </div>
    );
}

