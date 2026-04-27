import type { Metadata } from 'next'
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"
import { MapPin, Phone, Mail, Printer, ExternalLink } from "lucide-react"

export const metadata: Metadata = {
  title: 'צור קשר',
  description: 'צרו קשר עם משרד עורכי דין בן חמו לקביעת פגישת ייעוץ. כתובתנו: קניון G רוטשילד 45, ראשון לציון.',
}

export default function Contact() {
  return (
    <div className="animate-in fade-in duration-1000">
      <Breadcrumbs
        title="צור קשר"
        items={[{ label: "צור קשר", href: "/contact" }]}
      />
      <div className="container mx-auto px-4 py-12 mb-20">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content Area */}
          <div className="flex-1 main-content-card p-8 md:p-16 space-y-12">

            <header className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900">דברו איתנו</h2>
              <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">נשמח לעמוד לרשותכם ולתת מענה מקצועי ומהיר לכל שאלה בתחום דיני העבודה.</p>
            </header>

            <div className="grid md:grid-cols-2 gap-10">
              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="p-4 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-[#19A0CC] uppercase tracking-widest mb-1">כתובת המשרד</p>
                    <p className="text-2xl font-bold text-slate-800">קניון G רוטשילד 45, ראשון לציון</p>
                    <a href="https://maps.google.com/?q=רוטשילד+45+ראשון+לציון" target="_blank" className="text-primary font-bold flex items-center gap-2 mt-2 hover:underline">
                      פתחו ב-Google Maps
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="p-4 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <Phone className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-[#19A0CC] uppercase tracking-widest mb-1">טלפון ישיר</p>
                    <p className="text-2xl font-bold text-slate-800" dir="ltr">03-9608778</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="p-4 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <Printer className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-[#19A0CC] uppercase tracking-widest mb-1">פקס</p>
                    <p className="text-2xl font-bold text-slate-800" dir="ltr">03-9608886</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="p-4 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                    <Mail className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-black text-[#19A0CC] uppercase tracking-widest mb-1">דואר אלקטרוני</p>
                    <a href="mailto:office@ybl-law.com" className="text-2xl font-bold text-slate-800 hover:text-primary transition-colors">office@ybl-law.com</a>
                  </div>
                </div>
              </div>

              {/* Right side - Decorative or Mini Map Placeholder */}
              <div className="relative aspect-square md:aspect-auto rounded-3xl overflow-hidden bg-slate-100 border-4 border-white shadow-2xl">
                <div className="absolute inset-0 bg-primary/5 flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-primary shadow-lg animate-pulse">
                    <MapPin className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-800">אנחנו כאן בקניון G</h4>
                  <p className="text-slate-600">מחכים לכם לקומה המשרדים, דלת 45.</p>
                </div>
              </div>
            </div>

            <div className="bg-[#0a2d4d] text-white p-10 rounded-2xl space-y-4">
              <h3 className="text-2xl font-black">שעות פעילות המשרד:</h3>
              <p className="text-xl opacity-90">ימים א' - ה' בין השעות 09:00 - 17:30</p>
              <p className="text-[#19A0CC] font-bold">ניתן לתאם פגישות מחוץ לשעות הפעילות בתיאום מראש.</p>
            </div>
          </div>

          <div className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-8">
              <Sidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
