"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, BookOpen } from "lucide-react";
import { useLanguage } from "@/lib/i18n/context";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
    const { t } = useLanguage();
    const pathname = usePathname();

    const navItems = [
        { name: t('home'), href: "/", icon: Home },
        { name: t('startReading'), href: "/islam", icon: BookOpen },
        { name: t('mahram'), href: "/mahram", icon: Info },
    ];

    return (
        <header className="sticky top-0 z-40 w-full bg-[#F4F1EA]/80 backdrop-blur-md border-b border-[#2C3E30]/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo/Brand */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 bg-[#2C3E30] rounded-lg flex items-center justify-center text-[#F4F1EA] group-hover:scale-110 transition-transform">
                            <BookOpen size={18} />
                        </div>
                        <span className="font-bold text-[#2C3E30] hidden sm:block">Digital Quran</span>
                    </Link>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`text-sm font-medium transition-colors hover:text-[#2C3E30] ${pathname === item.href ? "text-[#2C3E30]" : "text-[#5C6B5F]"
                                    }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Mobile Navigation / Actions */}
                    <div className="flex items-center gap-4">
                        <div className="md:hidden flex items-center gap-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`p-2 rounded-lg transition-colors ${pathname === item.href ? "bg-[#2C3E30]/5 text-[#2C3E30]" : "text-[#5C6B5F]"
                                        }`}
                                    title={item.name}
                                >
                                    <item.icon size={20} />
                                </Link>
                            ))}
                        </div>
                        <div className="relative h-10 w-24">
                            <LanguageSwitcher />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
