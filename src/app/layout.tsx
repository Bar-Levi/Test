import type { Metadata } from 'next';
import { Assistant } from 'next/font/google';
import './globals.css';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { AccessibilityIcon } from '@/components/AccessibilityIcon';

const assistant = Assistant({
  subsets: ['hebrew', 'latin'],
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-assistant',
});

export const metadata: Metadata = {
  title: {
    template: '%s | יוסי בן חמו - משרד עורכי דין',
    default: 'יוסי בן חמו - משרד עורכי דין | Yossi Ben Hamo Law Office',
  },
  description: 'משרד עורכי דין המתמחה בדיני עבודה, ייצוג מעסיקים ועובדים, ליטיגציה וזכויות עובדים.',
  keywords: ['דיני עבודה', 'עורך דין', 'יוסי בן חמו', 'ייצוג עובדים', 'ייצוג מעסיקים', 'ראשון לציון', 'ליטיגציה'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={assistant.variable}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Header />

        <main className="flex-grow">
          {children}
        </main>

        <footer className="bg-[#0a2d4d] text-white py-20 mt-0 border-t border-white/5 relative overflow-hidden">
          {/* Decorative background for footer */}
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center md:text-right">
              {/* Address */}
              <div className="space-y-4 group">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#19A0CC]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                  </div>
                  <h3 className="text-[#19A0CC] font-black text-xl">כתובת:</h3>
                </div>
                <p className="text-gray-300 text-lg pr-0 md:pr-13">קניון G רוטשילד 45, ראשון לציון</p>
              </div>

              {/* Phones */}
              <div className="space-y-4 group">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#19A0CC]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                  </div>
                  <h3 className="text-[#19A0CC] font-black text-xl">טלפונים:</h3>
                </div>
                <p className="text-gray-300 text-lg pr-0 md:pr-13" dir="ltr">
                  טל': 03-9608886 | פקס: 03-9608778
                </p>
              </div>

              {/* Email */}
              <div className="space-y-4 group">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#19A0CC]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
                  </div>
                  <h3 className="text-[#19A0CC] font-black text-xl">דוא"ל:</h3>
                </div>
                <a href="mailto:office@ybl-law.com" className="text-gray-300 text-lg hover:text-white transition-colors block pr-0 md:pr-13">
                  office@ybl-law.com
                </a>
              </div>

              {/* Hours */}
              <div className="space-y-4 group">
                <div className="flex items-center justify-center md:justify-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-[#19A0CC]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  </div>
                  <h3 className="text-[#19A0CC] font-black text-xl">שעות פעילות:</h3>
                </div>
                <p className="text-gray-300 text-lg pr-0 md:pr-13">ימים א' - ה' 09:00 - 17:30</p>
              </div>
            </div>

            <div className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="relative w-10 h-10 bg-white p-1 rounded-sm">
                  <Image src="/law_firm_logo_new_1777269954778.png" alt="Logo" fill className="object-contain" priority={true} />
                </div>
                <p className="text-sm font-bold text-gray-400">© {new Date().getFullYear()} כל הזכויות שמורות למשרד עורך דין יוסי בן חמו</p>
              </div>
              <div className="flex gap-6">
                <Link href="#" className="text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-widest font-black">Privacy Policy</Link>
                <Link href="#" className="text-xs text-gray-500 hover:text-white transition-colors uppercase tracking-widest font-black">Accessibility Statement</Link>
              </div>
            </div>
          </div>
        </footer>

        <AccessibilityIcon />
      </body>
    </html>
  );
}

