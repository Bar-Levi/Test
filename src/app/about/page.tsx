import type { Metadata } from 'next'
import Image from "next/image"
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"
import { CheckCircle2, ShieldCheck, Scale } from "lucide-react"

export const metadata: Metadata = {
  title: 'אודות המשרד',
  description: 'הכירו את משרד עורכי דין בן חמו - מומחיות בדיני עבודה, ליטיגציה וניסיון של שנים בייצוג עובדים ומעסיקים.',
}

export default function About() {
  const services = [
    "מתן שירותים משפטיים וליטיגציה בתחום יחסי עבודה, דיני עבודה ותאונות עבודה.",
    "טיפול בהיבטים המשפטיים במצב של אפליה או חוסר שוויון הזדמנויות בעבודה.",
    "טיפול בהיבטים המשפטיים של כל נושאי השכר החל משכר עבודה, דרך שעות נוספות, הלנת שכר, דמי חופשה שנתית, פדיון חופשה שנתית, דמי הבראה, דמי מחלה וכו'.",
    "עריכת חוזי עבודה עבור קבלנים עצמאיים, פרילנסרים וכן חוזי עבודה בענפי המשק השונים.",
    "ייצוג עובדים בישיבות שימוע ובפני ועדות פריטטיות.",
    "משרדנו מטפל גם בגוון הפלילי של דיני עבודה ומייצג נאשמים שהוגשו כנגדם כתבי אישום לבית הדין לעבודה. (משרדנו מייצג בעניין זה גם נאשמים מטעם הסנגוריה הציבורית).",
    "הרצאות פתיחה למתן צווי מניעה להשבת עובד למקום עבודתו הן במגזר הפרטי והן במגזר הציבורי.",
    "ניהול משא ומתן קיבוצי בשם מעבידים או בשם ארגוני מעבידים.",
    "ייצוג מעסיקים בתביעות עובדים ובכלל זה בתובענות ייצוגיות.",
    "משרדנו מייצג עובדים בסכסוכים אישיים לרבות הליכים משמעתיים הליכי שימוע, בוררות ובתי דין לעבודה.",
    "ליווי עובדים לקראת פרישה מהעבודה תוך כדי שימת דגש על נסיבות סיום העבודה עובר להתפטרות/פיטורים.",
    "כמומחה בדיני עבודה, משרדנו מייצג עוברים במצב של הליכי פירוק או פשיטת רגל המעסיק.",
    "הגשת תביעות ייצוגיות בשם עובדים.",
    "עבודת נשים, פיטורי אישה בהריון, ייצוג נשים בהריון בהליך לקבלת היתר לפיטורים.",
    "תביעת פיצויים לעובדים בגין הפרת חוזה עבודה.",
    "עריכת הסכמי עבודה וניסוח הסכמי שכר לעובדים.",
    "ליווי מעסיקים בהטמעתו של תיקון 24 לחוק הגנת השכר.",
    "ניסוח חוזי פרישה לקראת יציאה לפנסיה."
  ]

  return (
    <div className="animate-in fade-in duration-1000">
      <Breadcrumbs
        title="אודות המשרד"
        items={[{ label: "אודותינו", href: "/about" }]}
      />
      <div className="container mx-auto px-4 py-12 mb-20">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content Area */}
          <div className="flex-1 space-y-12 main-content-card p-8 md:p-16">

            <div className="flex flex-col lg:flex-row gap-10">
              <div className="lg:w-1/3 shrink-0">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-2xl border-4 border-white ring-1 ring-slate-100">
                  <Image
                    src="/law_books_scales_modern_1777268748943.png"
                    alt="Law and Justice"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="flex-1 space-y-6">
                <header className="space-y-4">
                  <div className="inline-flex items-center gap-3 text-primary mb-1">
                    <ShieldCheck className="w-6 h-6" />
                    <span className="font-black text-sm tracking-widest uppercase">Professional Excellence</span>
                  </div>
                  <h2 className="text-4xl font-black text-slate-900 leading-tight">
                    משרד עורכי דין <span className="text-primary">בן חמו</span>
                  </h2>
                </header>

                <div className="space-y-6 text-xl leading-relaxed text-slate-700 font-medium">
                  <p>
                    משרד עורכי דין <span className="font-bold text-slate-900">בן חמו</span> מעניק טווח רחב של שירותים משפטיים בתחומי דיני עבודה השונים ובכלל זה הלנת שכר, שעות נוספות, תנאים סוציאליים, פנסיה, קרן השתלמות, פיצויי פיטורים, זכויות הקבועות בהסכמים קיבוציים/אישיים, ייצוג בבתי הדין לעבודה, תביעות לביטוח לאומי לרבות עררים למל''ל וערעורים לביה''ד לעבודה וכן תביעות אובדן כושר עבודה.
                  </p>
                  <p>
                    למשרד ניסיון עשיר בייצוג עובדים ומעסיקים במגוון רחב של סוגיות בתחומי דיני עבודה והוא מעודכן בכל עת בחידושי הפסיקה ועדכוני החקיקה. כמו כן, השירותים המשפטיים המקיפים בתחום משפטי אחד לצד היחס האישי והאדיב הניתנים לכל לקוח, תורמים לחיזוק המוניטין של המשרד כמשרד ממוקד ומקצועי השם את הלקוח במרכז העשייה.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8 text-xl leading-relaxed text-slate-700 font-medium">
              <p>
                בראש המשרד עומד עורך דין מקצועי ואמין בעל היכרות מעמיקה בתחומים דיני עבודה, דיני הביטוח הלאומי ודיני הביטוח בפרט (אובדן כושר עבודה). כמו כן, המשרד מסתייע במומחים מתחומי הרפואה השונים, המגדילים בעשרות מונים את סיכויי הלקוחות לממש את זכויותיהם.
              </p>

              <div className="p-8 bg-primary/5 border-r-4 border-primary rounded-l-xl italic text-slate-900">
                "סיכויי הצלחת התביעות תלויים בראש ובראשונה באופן הכנת כתבי בית הדין, ניתוח מלוא המחלוקות נשוא כתב התביעה והקפדה על אסטרטגית ניהול תיק אקטיבית תוך כדי בחינה מתמדת של הצעות פשרה לסיום התיק בכל שלב של ניהול התיק ובלבד שזכויותיו של העובד לא ייפעו ו/או יגרעו."
              </div>

              <section className="pt-8">
                <h3 className="text-2xl font-black text-slate-900 mb-8 border-b pb-4 flex items-center gap-3">
                  <Scale className="w-8 h-8 text-primary" />
                  להלן השירותים אשר תוכלו לקבל במשרדינו:
                </h3>

                <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                  {services.map((service, idx) => (
                    <div key={idx} className="flex items-start gap-4 group">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1 group-hover:bg-primary group-hover:text-white transition-all">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="text-lg text-slate-800 leading-snug">{service}</span>
                    </div>
                  ))}
                </div>
              </section>

              <div className="pt-12 p-8 bg-slate-50 rounded-xl border border-slate-100">
                <h4 className="text-2xl font-black text-slate-900 mb-4">שכר טרחה</h4>
                <p className="text-lg leading-relaxed">
                  פגישות הייעוץ במשרד כרוכות בתשלום בהתאם לתעריפים הנהוגים במשרד. המשרד מגלה גמישות בכל הנוגע להסכמי שכר הטרחה והתנאי התשלום עם זאת יובהר כי משרדנו גובה שכר טרחה בהתאם לפעולות הנדרשות בשם לב למידת ההשקעה הנדרשת בכל הליך והליך. משרדנו, אשר ידוע במוניטין ובשמו הטוב, אינו מציע פתרונות קסם ללקוחות, וכאשר אין מקום לניהול הליך משפטי משרדנו יבהיר זאת ללקוח ויציג בפניו את סיכויי התובענה.
                </p>
                <p className="mt-6 font-bold text-primary text-xl text-center">
                  הנכם מוזמנים ליצור קשר עם מזכירתו של עו"ד יוסי בן חמו לתיאום פגישת ייעוץ ראשונית.
                </p>
              </div>
            </div>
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
