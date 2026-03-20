import { getSurahs, getSurah } from '@/lib/api';
import { notFound } from 'next/navigation';
import ChapterContent from '@/components/ChapterContent';
import { Metadata } from 'next';


interface Surah {
    id: number;
}

// Generate params for static export
export async function generateStaticParams() {
    const surahs = await getSurahs('islam');
    return surahs.map((surah: Surah) => ({
        religion: 'islam',
        chapter: surah.id.toString(),
    }));
}

// Generate Metadata
export async function generateMetadata({ params }: { params: Promise<{ religion: string; chapter: string }> }): Promise<Metadata> {
    const { religion, chapter } = await params;
    const surah = await getSurah(religion, chapter);
    if (!surah) return { title: 'Surah Not Found' };

    return {
        title: `${surah.surah_name} (${surah.arabic_name}) | Digital Quran Indonesia`,
        description: `Read Surah ${surah.surah_name} with Indonesian translation.`,
    };
}

export default async function ChapterPage({ params }: { params: Promise<{ religion: string; chapter: string }> }) {
    const { religion, chapter } = await params;


    if (religion !== 'islam') {
        return notFound();
    }

    const surah = await getSurah(religion, chapter);

    if (!surah) {
        return notFound();
    }

    const nextSurahId = parseInt(chapter) + 1;
    const prevSurahId = parseInt(chapter) - 1;

    return (
        <ChapterContent
            surah={surah}
            prevSurahId={prevSurahId}
            nextSurahId={nextSurahId}
        />
    );
}
