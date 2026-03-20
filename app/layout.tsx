import type { Metadata } from "next";
import { Inter, Amiri } from "next/font/google"; // Amiri for Arabic
import "./globals.css";
import Providers from "@/components/Providers";
import LanguageSwitcher from "@/components/LanguageSwitcher";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const amiri = Amiri({
  weight: ["400", "700"],
  subsets: ["arabic"],
  variable: "--font-amiri"
});

export const metadata: Metadata = {
  title: "Digital Quran Indonesia",
  description: "Read the complete Quran anytime, anywhere.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${inter.variable} ${amiri.variable} bg-[#F4F1EA] text-[#2C3E30] antialiased`}>
        <Providers>
          <div className="min-h-screen flex flex-col relative">
            <header className="relative">
              <LanguageSwitcher />
            </header>
            <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              {children}
            </main>
            <footer className="py-8 text-center text-sm text-[#5C6B5F] mt-auto border-t border-[#2C3E30]/5">
              <p className="px-4">This platform is created for educational and reading purposes only.</p>
            </footer>
          </div>
        </Providers>
      </body>
    </html>

  );
}
