import type { Metadata } from 'next'
import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"
import { ExternalLink, Landmark, ShieldCheck, HelpCircle } from "lucide-react"

export const metadata: Metadata = {
  title: 'קישורים חיוניים',
  description: 'ריכוז קישורים שימושיים ומידע חיוני בתחום דיני העבודה, ביטוח לאומי ומוסדות ממשלתיים.',
}

export default function Links() {
  const links = [
    {
      title: "משרד העבודה, הרווחה והשירותים החברתיים",
      description: "הגוף הממשלתי האחראי על אכיפת חוקי העבודה, מתן רישיונות וזכויות עובדים במדינת ישראל.",
      href: "https://www.gov.il/he/departments/labor",
      icon: ShieldCheck
    },
    {
      title: "נציבות שירות המדינה",
      description: "אחראית על ניהול המשאב האנושי בשירות המדינה, תנאי העסקה ומכרזים לעובדי מדינה.",
      href: "https://www.gov.il/he/departments/csc",
      icon: Landmark
    },
    {
      title: "המוסד לביטוח לאומי",
      description: "מידע מפורט על זכויות סוציאליות, קצבאות, דמי אבטלה, נפגעי עבודה וביטוח בריאות. באתר ניתן למצוא טפסים להגשה ובירור סטטוס תביעות.",
      href: "https://www.btl.gov.il",
      icon: HelpCircle
    }
  ]

  return (
    <div className="animate-in fade-in duration-1000">
      <Breadcrumbs
        title="קישורים חיוניים"
        items={[{ label: "קישורים", href: "/links" }]}
      />
      <div className="container mx-auto px-4 py-12 mb-20">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content Area */}
          <div className="flex-1 space-y-8">
            {links.map((link, idx) => {
              const Icon = link.icon
              return (
                <div key={idx} className="main-content-card p-8 md:p-12 hover:shadow-2xl transition-all duration-500 group relative">
                  <div className="absolute top-0 left-0 w-2 h-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="p-5 bg-primary/10 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-sm shrink-0">
                      <Icon className="w-10 h-10" />
                    </div>
                    <div className="space-y-4">
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-2xl md:text-3xl font-black text-slate-900 group-hover:text-primary transition-colors flex items-center gap-3">
                        {link.title}
                        <ExternalLink className="w-5 h-5 opacity-30 group-hover:opacity-100" />
                      </a>
                      <p className="text-xl text-slate-600 leading-relaxed max-w-3xl">
                        {link.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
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
