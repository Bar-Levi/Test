import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"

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
    <div>
      <Breadcrumbs 
        title="מכתבי תודה" 
        items={[{ label: "מכתבי תודה", href: "/testimonials" }]} 
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 bg-white p-8 rounded-lg shadow-sm border border-slate-100">
            <ul className="space-y-4">
              {letters.map((letter, idx) => (
                <li key={idx} className="flex items-center gap-3 border-b border-slate-100 pb-3 last:border-0">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                  <a href="#" className="text-lg text-primary hover:underline font-medium">
                    {letter}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="hidden lg:block">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  )
}