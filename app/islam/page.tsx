import { getSurahs } from '@/lib/api';
import SurahListClient from '@/components/SurahListClient';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Surah List | Digital Quran Indonesia",
    description: "Browse all 114 Surahs of the Quran.",
};

export default async function IslamPage() {
    const surahs = await getSurahs('islam');


    return (
        <main className="min-h-screen bg-[#F4F1EA] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto space-y-8">
                <SurahListClient surahs={surahs} />

            </div>
        </main>
    );
}
