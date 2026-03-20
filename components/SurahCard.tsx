"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/context";

interface Surah {
    id: number;
    name: string;
    arabic_name: string;
    total_verses: number;
    revelation_type: string;
}

export default function SurahCard({ surah }: { surah: Surah }) {
    const { t } = useLanguage();

    return (
        <Link href={`/islam/${surah.id}`} className="group block">
            <div className="relative overflow-hidden rounded-xl bg-white p-5 sm:p-6 shadow-sm border border-[#E5E7EB] hover:border-[#2C3E30]/30 hover:shadow-md transition-all duration-300">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                        <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#F4F1EA] text-[#2C3E30] font-bold text-base sm:text-lg group-hover:bg-[#2C3E30] group-hover:text-[#F4F1EA] transition-colors">
                            {surah.id}
                        </div>
                        <div className="truncate">
                            <h3 className="font-semibold text-[#2C3E30] text-base sm:text-lg truncate">{surah.name}</h3>
                            <p className="text-xs sm:text-sm text-[#5C6B5F] truncate">
                                {surah.revelation_type === 'Meccan' ? t('mecca') : surah.revelation_type === 'Medinan' ? t('medina') : surah.revelation_type} • {surah.total_verses} {t('ayahs')}
                            </p>
                        </div>
                    </div>
                    <div className="text-right shrink-0">
                        <span className="font-arabic text-xl sm:text-2xl text-[#2C3E30]">{surah.arabic_name}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

