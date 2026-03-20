/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '../public/data/islam');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function fetchData() {
  console.log('Fetching Quran data...');

  try {
    // 1. Fetch Surah List (Metadata)
    console.log('Fetching Surah list...');
    const surahResponse = await fetch('http://api.alquran.cloud/v1/surah');
    const surahData = await surahResponse.json();
    
    if (surahData.code !== 200) throw new Error('Failed to fetch surah list');
    const surahList = surahData.data;

    // 2. Fetch Full Quran (Uthmani)
    console.log('Fetching Quran text (Uthmani)...');
    const quranResponse = await fetch('http://api.alquran.cloud/v1/quran/quran-uthmani');
    const quranData = await quranResponse.json();
    if (quranData.code !== 200) throw new Error('Failed to fetch Quran text');

    // 3. Fetch Full Quran (Indonesian Translation)
    console.log('Fetching Quran translation (Indonesian)...');
    const translationResponse = await fetch('http://api.alquran.cloud/v1/quran/id.indonesian');
    const translationData = await translationResponse.json();
    if (translationData.code !== 200) throw new Error('Failed to fetch translation');

    console.log('Processing data...');

    // Process Surah List
    const processedSurahList = surahList.map(surah => ({
      id: surah.number,
      name: surah.englishName, // Latin name
      arabic_name: surah.name,
      total_verses: surah.numberOfAyahs,
      revelation_type: surah.revelationType,
      audio_url: `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${String(surah.number).padStart(3, '0')}.mp3`
    }));

    // Save surah-list.json
    fs.writeFileSync(
      path.join(OUTPUT_DIR, 'surah-list.json'),
      JSON.stringify(processedSurahList, null, 2)
    );
    console.log('Generated surah-list.json');

    // Process each Surah
    for (const surahMeta of surahList) {
      const surahNumber = surahMeta.number;
      
      // Find the surah in the Quran text and translation data
      // API returns data as an array of Surahs
      const textSurah = quranData.data.surahs.find(s => s.number === surahNumber);
      const transSurah = translationData.data.surahs.find(s => s.number === surahNumber);

      if (!textSurah || !transSurah) {
        console.error(`Missing data for Surah ${surahNumber}`);
        continue;
      }

      // Merge verses
      const verses = textSurah.ayahs.map((ayah, index) => {
        const transAyah = transSurah.ayahs[index];
        return {
          number: ayah.numberInSurah,
          arabic: ayah.text,
          translation: transAyah ? transAyah.text : '',
        };
      });

      const surahJson = {
        religion: "islam",
        book: "Quran",
        surah_number: surahNumber,
        surah_name: surahMeta.englishName,
        arabic_name: surahMeta.name,
        revelation_type: surahMeta.revelationType,
        total_verses: surahMeta.numberOfAyahs,
        audio_url: `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${String(surahNumber).padStart(3, '0')}.mp3`,
        verses: verses
      };

      // Save {number}.json
      fs.writeFileSync(
        path.join(OUTPUT_DIR, `${surahNumber}.json`),
        JSON.stringify(surahJson, null, 2)
      );
      // console.log(`Generated ${surahNumber}.json`);
    }

    console.log('Successfully generated all 114 Surah JSON files.');

  } catch (error) {
    console.error('Error generating data:', error);
  }
}

fetchData();
