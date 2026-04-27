import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"

export default function About() {
  const services = [
    "שירותים משפטיים וליטיגציה",
    "אפליה בעבודה (חוק שוויון הזדמנויות)",
    "נושאי שכר והלנת שכר",
    "עריכת חוזי עבודה והסכמים קיבוציים",
    "ייצוג בשימועים",
  ]

  const subServices = [
    "טיפול בפן הפלילי של דיני עבודה",
    "הרצאות והכשרות למעסיקים",
    "משא ומתן קיבוצי",
    "ייצוג מעסיקים בתובענות ייצוגיות",
    "ייצוג בסכסוכים אזרחיים",
    "ליווי עובדים לקראת פרישה",
  ]

  return (
    <div>
      <Breadcrumbs 
        title="אודותינו" 
        items={[{ label: "אודותינו", href: "/about" }]} 
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-8 bg-white p-8 rounded-lg shadow-sm border border-slate-100">
            <div className="space-y-6 text-lg leading-relaxed text-slate-700">
              <p>משרדנו מתמחה בתחום דיני העבודה על כל רבדיו, לרבות ייצוג עובדים ומעסיקים בבתי הדין לעבודה בכל רחבי הארץ. המשרד מעניק ליווי משפטי צמוד ומקצועי בכל הקשור לזכויות עובדים, הלנת שכר, פנסיה, ביטוח לאומי, הודעה מוקדמת, ופיצויי פיטורין.</p>
              <p>משרדנו הינו משרד בעל ניסיון עשיר בליטיגציה (ייצוג בבתי משפט) ומתמחה בניהול תיקים מורכבים בערכאות השונות. אנו מאמינים כי המפתח להצלחה טמון בשילוב שבין ידע משפטי מעמיק, יחס אישי לכל לקוח וחתירה בלתי מתפשרת להשגת התוצאה הטובה ביותר עבורו.</p>
              <p>המשרד מנוהל על ידי עו"ד יוסי בן חמו, המביא עמו ניסיון מקצועי רב, אמינות ויושרה. אנו מחויבים להעניק ללקוחותינו את השירות הטוב ביותר, תוך דגש על זמינות, יעילות ושקיפות מלאה לאורך כל התהליך המשפטי.</p>
              <p>המשרד בוחן בקפידה את סיכויי הצלחת התביעות בטרם הגשתן, תוך הכנת כתבי דין מקצועיים וניהול התיק באופן המדויק ביותר להשגת המטרה.</p>
            </div>

            <section className="space-y-6">
              <h3 className="text-xl font-bold text-primary">להלן השירותים אשר תוכלו לקבל במשרדינו:</h3>
              <ul className="space-y-3">
                {services.map((service, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-3 h-3 bg-black mt-2 shrink-0" />
                    <span className="text-lg">{service}</span>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3 pr-8">
                {subServices.map((service, idx) => (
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