import type { Metadata } from 'next'
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"
import { MessageSquareQuote, FileText } from "lucide-react"

export const metadata: Metadata = {
  title: 'מכתבי תודה והמלצות',
  description: 'קראו מה לקוחותינו אומרים - המלצות ומכתבי תודה מעובדים ומעסיקים שקיבלו שירות משפטי ממשרד עו"ד בן חמו.',
}

export default function Testimonials() {
  const letters = [
    "מכתב תודה – מרילין שביט",
    "שלומי דגן – מכתב תודה",
    "אליקו שטחים – מכתב תודה",
    "מכתב המלצה - חברת א.ג שירותים",
    "תודה אישית - משפחת כהן",
    "המלצה מקצועית - מפעל דרום",
    "מכתב הוקרה - עובדי הייטק",
    "מכתב תודה - שירותי לוגיסטיקה",
  ]

  return (
    <div className="animate-in fade-in duration-1000">
      <Breadcrumbs
        title="מכתבי תודה והמלצות"
        items={[{ label: "מכתבי תודה", href: "/testimonials" }]}
      />
      <div className="container mx-auto px-4 py-12 mb-20">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content Area */}
          <div className="flex-1 main-content-card p-8 md:p-16 space-y-12">

            <header className="space-y-4">
              <div className="inline-flex items-center gap-3 text-primary mb-2">
                <MessageSquareQuote className="w-8 h-8" />
                <span className="font-black text-sm tracking-widest uppercase">Success Stories</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">מה הלקוחות <span className="text-primary italic">אומרים עלינו</span></h2>
              <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">אנו גאים בשירות המקצועי והאישי שאנו מעניקים לכל לקוח. להלן מקבץ חלקי של מכתבי תודה והמלצות שקיבלנו לאורך השנים.</p>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
              {letters.map((letter, idx) => (
                <div key={idx} className="group p-6 bg-slate-50 hover:bg-white border border-slate-100 hover:border-primary/20 rounded-xl hover:shadow-xl transition-all duration-300 flex items-center gap-4 cursor-pointer">
                  <div className="p-3 bg-white group-hover:bg-primary/10 rounded-lg text-slate-400 group-hover:text-primary transition-colors shadow-sm">
                    <FileText className="w-6 h-6" />
                  </div>
                  <a href="#" className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors">
                    {letter}
                  </a>
                </div>
              ))}
            </div>

            <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row items-center gap-8 bg-primary/5 p-8 rounded-2xl">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-primary shadow-lg shrink-0">
                <MessageSquareQuote className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h4 className="text-2xl font-black text-slate-900">רוצים להצטרף לקהל לקוחותינו המרוצים?</h4>
                <p className="text-lg text-slate-600">היושרה המקצועית והחתירה להישגים הם נר לרגלינו. צרו קשר עוד היום.</p>
              </div>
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
