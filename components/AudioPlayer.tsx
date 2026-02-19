"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, CircleStop } from "lucide-react";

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
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-sm border border-gray-100">
            <audio ref={audioRef} src={audioUrl} preload="none" />

            <button
                onClick={togglePlay}
                className="w-10 h-10 flex items-center justify-center bg-[#2C3E30] text-white rounded-full hover:bg-[#3A5240] transition-colors"
            >
                {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-1" />}
            </button>

            <div className="flex-1 w-24 md:w-32 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                    className="h-full bg-[#D4A373] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
