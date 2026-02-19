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
            <LanguageSwitcher />
            {children}
            <footer className="py-6 text-center text-sm text-[#5C6B5F] mt-auto">
              <p>This platform is created for educational and reading purposes only.</p>
            </footer>
          </div>
        </Providers>
      </body>
    </html>

  );
}
