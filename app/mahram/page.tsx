"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Info, X, ZoomIn } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";

export default function MahramPage() {
    const { t } = useLanguage();
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    // Close modal on escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === "Escape") setSelectedImage(null);
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, []);

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (selectedImage) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [selectedImage]);

    return (
        <main className="min-h-screen bg-[#F4F1EA] py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header/Back Button */}
                <div className="flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-[#5C6B5F] hover:text-[#2C3E30] transition-colors"
                    >
                        <ArrowLeft size={20} />
                        <span>{t('backToHome')}</span>
                    </Link>
                    <div className="flex items-center gap-2 text-[#2C3E30] font-semibold">
                        <Info size={20} />
                        <h1 className="text-xl sm:text-2xl">{t('mahram')}</h1>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-12">
                    {[1, 2].map((num) => (
                        <section key={num} className="space-y-4">
                            <div
                                onClick={() => setSelectedImage(`/images/${num}.jpeg`)}
                                className="group relative bg-white p-4 rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-zoom-in hover:shadow-md transition-all duration-300"
                            >
                                <div className="relative aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-[1.02]">
                                    <Image
                                        src={`/images/${num}.jpeg`}
                                        alt={`Mahram Infographic ${num}`}
                                        fill
                                        className="object-contain"
                                        priority={num === 1}
                                    />
                                </div>
                                {/* Zoom Icon Overlay */}
                                <div className="absolute inset-0 bg-[#2C3E30]/0 group-hover:bg-[#2C3E30]/5 flex items-center justify-center transition-all duration-300">
                                    <div className="bg-white/90 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-[#2C3E30]">
                                        <ZoomIn size={24} />
                                    </div>
                                </div>
                            </div>
                        </section>
                    ))}
                </div>

                {/* Footer Note */}
                <footer className="text-center text-[#5C6B5F] text-sm pt-8 border-t border-[#2C3E30]/5">
                    <p>Semoga informasi ini bermanfaat dalam memahami syariat tentang Mahram.</p>
                </footer>
            </div>

            {/* Zoom Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C3E30]/90 backdrop-blur-sm animate-in fade-in duration-300"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        className="absolute top-6 right-6 p-2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 z-50"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImage(null);
                        }}
                    >
                        <X size={24} />
                    </button>

                    <div
                        className="relative w-full h-full max-w-5xl max-h-[90vh] flex items-center justify-center overflow-hidden animate-in zoom-in-95 duration-300 ease-out"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={selectedImage}
                            alt="Zoomed Infographic"
                            width={1200}
                            height={900}
                            className="w-auto h-auto max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                            priority
                        />
                    </div>
                </div>
            )}
        </main>
    );
}
