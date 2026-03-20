"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export default function Home() {
  const { t } = useLanguage();

    return (
        <main className="flex-1 flex flex-col items-center justify-center p-4 sm:p-8 text-center">
            <div className="w-full max-w-lg md:max-w-2xl space-y-10 py-12">
                <div className="space-y-6">
                    <div className="mx-auto w-24 h-24 md:w-32 md:h-32 bg-[#2C3E30] rounded-full flex items-center justify-center text-[#F4F1EA] shadow-xl shadow-[#2C3E30]/10">
                        <BookOpen size={48} className="md:hidden" />
                        <BookOpen size={64} className="hidden md:block" />
                    </div>
                    <div className="space-y-2">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#2C3E30]">
                            {t('title')}
                        </h1>
                        <p className="text-lg md:text-xl text-[#5C6B5F] max-w-md mx-auto">
                            {t('subtitle')}
                        </p>
                    </div>
                </div>

                <div className="flex justify-center pt-4">
                    <Link
                        href="/islam"
                        className="group relative inline-flex items-center justify-center px-10 py-4 text-xl font-medium text-[#F4F1EA] bg-[#2C3E30] rounded-full hover:bg-[#3A5240] transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2C3E30] shadow-lg"
                    >
                        {t('startReading')}
                    </Link>
                </div>
            </div>
        </main>
    );
}

