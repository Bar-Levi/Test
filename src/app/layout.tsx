import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { AccessibilityIcon } from '@/components/AccessibilityIcon';
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export const metadata: Metadata = {
  title: 'יוסי בן חמו - משרד עורכי דין | Yossi Ben Hamo Law Office',
  description: 'משרד עורכי דין המתמחה בדיני עבודה, ייצוג מעסיקים ועובדים, ליטיגציה וזכויות עובדים.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Assistant:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background text-slate-900">
        <Header />
        
        <main className="flex-grow">
          {children}
        </main>

        <footer className="bg-[#2c2c2c] text-white py-12 mt-12 border-t border-white/5">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-right">
              {/* Address */}
              <div className="space-y-4">
                <h3 className="text-[#4da6ff] font-bold text-xl">כתובת:</h3>
                <p className="text-gray-300">קניון G רוטשילד 45, ראשון לציון</p>
              </div>

              {/* Phones */}
              <div className="space-y-4">
                <h3 className="text-[#4da6ff] font-bold text-xl">טלפונים:</h3>
                <p className="text-gray-300" dir="ltr">
                  טל': 03-9608886 | פקס: 03-9608778
                </p>
              </div>

              {/* Email */}
              <div className="space-y-4">
                <h3 className="text-[#4da6ff] font-bold text-xl">דוא"ל:</h3>
                <a href="mailto:office@ybl-law.com" className="text-gray-300 hover:text-white transition-colors">
                  office@ybl-law.com
                </a>
              </div>

              {/* Hours */}
              <div className="space-y-4">
                <h3 className="text-[#4da6ff] font-bold text-xl">שעות פעילות:</h3>
                <p className="text-gray-300">ימים א' - ה' 09:00 - 17:30</p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
              <p>© כל הזכויות שמורות למשרד עורך דין יוסי בן חמו</p>
              <div className="flex items-center gap-2">
                <span>We ❤️ אתר בקליק בניית אתרים</span>
              </div>
            </div>
          </div>
        </footer>

        <AccessibilityIcon />
      </body>
    </html>
  );
}
