import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"

export default function Links() {
  const links = [
    {
      title: "משרד העבודה, הרווחה והשירותים החברתיים",
      description: "הגוף הממשלתי האחראי על אכיפת חוקי העבודה, מתן רישיונות וזכויות עובדים במדינת ישראל.",
      href: "#"
    },
    {
      title: "נציבות שירות המדינה",
      description: "אחראית על ניהול המשאב האנושי בשירות המדינה, תנאי העסקה ומכרזים לעובדי מדינה.",
      href: "#"
    },
    {
      title: "המוסד לביטוח לאומי",
      description: "מידע מפורט על זכויות סוציאליות, קצבאות, דמי אבטלה, נפגעי עבודה וביטוח בריאות.\nבאתר ניתן למצוא טפסים להגשה ובירור סטטוס תביעות.",
      href: "#"
    }
  ]

  return (
    <div>
      <Breadcrumbs 
        title="קישורים" 
        items={[{ label: "קישורים", href: "/links" }]} 
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-8">
             {links.map((link, idx) => (
                <div key={idx} className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 space-y-3">
                  <a href={link.href} className="text-2xl font-bold text-primary hover:underline block">
                    {link.title}
                  </a>
                  <p className="text-lg text-slate-700 whitespace-pre-line">
                    {link.description}
                  </p>
                </div>
             ))}
          </div>
          
          <div className="hidden lg:block">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  )
}