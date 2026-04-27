import type { Metadata } from 'next'
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"
import { Briefcase, ShieldCheck, Scale, CheckCircle2 } from "lucide-react"

export const metadata: Metadata = {
  title: 'ייעוץ למעסיקים וחברות',
  description: 'ליווי משפטי שוטף למעסיקים, בניית הסכמי העסקה, ציות לתיקון 24 והגנה מפני תביעות עובדים.',
}

export default function Employers() {
  const services = [
    "עריכת חוזי העסקה והסכמי סודיות",
    "בחינת סוגיות משפטיות שוטפות",
    "ייצוג בכתבי תביעה והליכים משפטיים",
    "ייעוץ בסיום יחסי עבודה (פיטורין ופרישה)",
    "ניהול משא ומתן קיבוצי ופרטני",
    "ייעוץ פנסיוני וזכויות נלוות",
    "הסדרי העסקה מותאמים לצורכי החברה",
    "טיפול בהליכים פליליים בתחום דיני עבודה",
  ]

  return (
    <div className="animate-in fade-in duration-700">
      <Breadcrumbs
        title="ייעוץ למעסיקים וחברות"
        items={[{ label: "ייעוץ למעסיקים וחברות", href: "/employers" }]}
      />
      <div className="container mx-auto px-4 py-12 mb-20">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content Area */}
          <div className="flex-1 space-y-12 main-content-card p-8 md:p-16">

            <header className="space-y-6">
              <div className="inline-flex items-center gap-3 text-primary mb-2">
                <Briefcase className="w-6 h-6" />
                <span className="font-black text-sm tracking-widest uppercase">Corporate Legal Solutions</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                ליווי משפטי שוטף <br /> <span className="text-primaryitalic underline decoration-primary/20 italic">למעסיקים וחברות</span>
              </h2>
            </header>

            <div className="space-y-8 text-xl leading-relaxed text-slate-700 font-medium">
              <div className="p-8 bg-slate-50 border-r-4 border-primary rounded-l-xl shadow-inner space-y-4">
                <p className="text-slate-900 font-bold">אנו מציעים שירותי ריטיינר למעסיקים וחברות המעניקים מעטפת משפטית מלאה ושוטפת.</p>
                <p className="text-slate-600">השירות מאפשר למעסיק לקבל מענה מהיר ומקצועי לכל סוגיה המתעוררת במהלך ניהול העסק, תוך צמצום משמעותי של חשיפה לתביעות.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 pt-6">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-black text-slate-900">ציות לחוק והגנה</h4>
                  <p className="text-lg">בהתאם לתיקון 24 לחוק הגנת השכר, קיימת חשיבות עליונה להודעה מסודרת על תנאי העסקה וניהול פנקסי עבודה מדויקים. המשרד מוודא כי כלל הנהלים בחברה עומדים בדרישות החוק המשתנות.</p>
                </div>
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg">
                    <Scale className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-black text-slate-900">ייעוץ מוקדם קריטי</h4>
                  <p className="text-lg">החשיבות בייעוץ משפטי מוקדם על ידי עורך דין המתמחה בתחום הנה קריטית. פעמים רבות, ייעוץ נכון בשלב הראשוני יכול למנוע נזקים כספיים כבדים והליכים משפטיים יקרים וממושכים בעתיד.</p>
                </div>
              </div>
            </div>

            <section className="bg-[#1D68AD] text-white p-10 md:p-14 rounded-2xl shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <h3 className="text-3xl font-black mb-10 flex items-center gap-4 relative z-10">
                <CheckCircle2 className="w-10 h-10 text-[#19A0CC]" />
                השירותים הינם רחבי היקף:
              </h3>

              <div className="grid md:grid-cols-2 gap-x-12 gap-y-6 relative z-10">
                {services.map((service, idx) => (
                  <div key={idx} className="flex items-center gap-4 group/item">
                    <div className="w-2 h-2 bg-[#19A0CC] rounded-full group-hover/item:scale-150 transition-transform" />
                    <span className="text-lg font-bold opacity-90 group-hover/item:opacity-100 transition-opacity">{service}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Desktop Sidebar sticky */}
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
