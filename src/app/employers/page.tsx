import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"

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
    <div>
      <Breadcrumbs 
        title="ייעוץ למעסיקים וחברות" 
        items={[{ label: "ייעוץ למעסיקים וחברות", href: "/employers" }]} 
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-8 bg-white p-8 rounded-lg shadow-sm border border-slate-100">
            <div className="space-y-6 text-lg leading-relaxed text-slate-700">
              <p>אנו מציעים שירותי ריטיינר למעסיקים וחברות המעניקים מעטפת משפטית מלאה ושוטפת. השירות מאפשר למעסיק לקבל מענה מהיר ומקצועי לכל סוגיה המתעוררת במהלך ניהול העסק, תוך צמצום משמעותי של חשיפה לתביעות.</p>
              <p>בהתאם לתיקון 24 לחוק הגנת השכר, קיימת חשיבות עליונה להודעה מסודרת על תנאי העסקה וניהול פנקסי עבודה מדויקים. משרדנו מוודא כי כלל הנהלים בחברה עומדים בדרישות החוק המשתנות.</p>
              <p>החשיבות בייעוץ משפטי מוקדם על ידי עורך דין המתמחה בתחום הנה קריטית. פעמים רבות, ייעוץ נכון בשלב הראשוני יכול למנוע נזקים כספיים כבדים והליכים משפטיים יקרים וממושכים בעתיד.</p>
            </div>

            <section className="space-y-6">
              <h3 className="text-xl font-bold text-primary">השירותים הינם רחבי היקף :</h3>
              <ul className="space-y-3">
                {services.map((service, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-3 h-3 bg-black mt-2 shrink-0" />
                    <span className="text-lg">{service}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          
          <div className="hidden lg:block">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  )
}