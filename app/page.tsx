"use client";

import Link from "next/link";
import { BookOpen } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export default function Home() {
  const { t } = useLanguage();

  return (
    <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md space-y-8">
        <div className="space-y-4">
          <div className="mx-auto w-20 h-20 bg-[#2C3E30] rounded-full flex items-center justify-center text-[#F4F1EA]">
            <BookOpen size={40} />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[#2C3E30]">
            {t('title')}
          </h1>
          <p className="text-lg text-[#5C6B5F]">
            {t('subtitle')}
          </p>
        </div>

        <div className="flex justify-center">
          <Link
            href="/islam"
            className="group relative inline-flex items-center justify-center px-8 py-3 text-lg font-medium text-[#F4F1EA] bg-[#2C3E30] rounded-full hover:bg-[#3A5240] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#2C3E30]"
          >
            {t('startReading')}
          </Link>
        </div>
      </div>
    </main>
  );
}

