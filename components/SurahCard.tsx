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
            <div className="relative overflow-hidden rounded-xl bg-white p-6 shadow-sm border border-[#E5E7EB] hover:border-[#2C3E30]/30 hover:shadow-md transition-all duration-300">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F1EA] text-[#2C3E30] font-bold text-lg group-hover:bg-[#2C3E30] group-hover:text-[#F4F1EA] transition-colors">
                            {surah.id}
                        </div>
                        <div>
                            <h3 className="font-semibold text-[#2C3E30] text-lg">{surah.name}</h3>
                            <p className="text-sm text-[#5C6B5F]">
                                {surah.revelation_type === 'Meccan' ? t('mecca') : surah.revelation_type === 'Medinan' ? t('medina') : surah.revelation_type} • {surah.total_verses} {t('ayahs')}
                            </p>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="font-arabic text-2xl text-[#2C3E30]">{surah.arabic_name}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}

