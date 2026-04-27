import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { AccessibilityIcon } from '@/components/AccessibilityIcon';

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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased min-h-screen flex flex-col bg-background">
        <Header />
        
        <main className="flex-grow">
          {children}
        </main>

        <footer className="bg-primary text-white py-8 mt-12 border-t border-white/10">
          <div className="container mx-auto px-4 text-center">
            <p className="text-sm opacity-80">
              © {new Date().getFullYear()} משרד עורכי דין יוסי בן חמו. כל הזכויות שמורות.
            </p>
          </div>
        </footer>

        <AccessibilityIcon />
      </body>
    </html>
  );
}