"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause } from "lucide-react";

export default function AudioPlayer({ audioUrl }: { audioUrl: string }) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateProgress = () => {
            if (audio.duration) {
                setProgress((audio.currentTime / audio.duration) * 100);
            }
        };

        const handleEnded = () => setIsPlaying(false);

        audio.addEventListener("timeupdate", updateProgress);
        audio.addEventListener("ended", handleEnded);

        return () => {
            audio.removeEventListener("timeupdate", updateProgress);
            audio.removeEventListener("ended", handleEnded);
        };
    }, []);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="flex-1 flex items-center gap-3 bg-white/90 backdrop-blur-sm p-2 sm:p-3 rounded-full shadow-md border border-gray-100 min-w-0 max-w-sm">
            <audio ref={audioRef} src={audioUrl} preload="none" />

            <button
                onClick={togglePlay}
                className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-[#2C3E30] text-white rounded-full hover:bg-[#3A5240] active:scale-95 transition-all shadow-lg shadow-[#2C3E30]/20 shrink-0"
            >
                {isPlaying ? <Pause size={20} className="sm:w-6 sm:h-6" /> : <Play size={20} className="sm:w-6 sm:h-6 ml-1" />}
            </button>

            <div className="flex-1 h-1.5 sm:h-2 bg-gray-100 rounded-full overflow-hidden min-w-[60px]">
                <div
                    className="h-full bg-gradient-to-r from-[#D4A373] to-[#E2BC95] transition-all duration-300 rounded-full shadow-[0_0_8px_rgba(212,163,115,0.4)]"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
