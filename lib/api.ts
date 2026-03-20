import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'public/data');

export async function getSurahs(religion: string = 'islam') {
    const filePath = path.join(DATA_DIR, religion, 'surah-list.json');
    if (!fs.existsSync(filePath)) return [];
    const fileContents = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContents);
}

export async function getSurah(religion: string, chapter: string) {
    const filePath = path.join(DATA_DIR, religion, `${chapter}.json`);
    if (!fs.existsSync(filePath)) return null;
    const fileContents = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(fileContents);
}

interface Surah {
    id: number;
}

export async function getSurahIds(religion: string = 'islam') {
    const surahs = await getSurahs(religion);
    return surahs.map((surah: Surah) => surah.id.toString());
}
