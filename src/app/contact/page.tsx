import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"
import { MapPin, Phone, Mail, Printer } from "lucide-react"

export default function Contact() {
  return (
    <div>
      <Breadcrumbs 
        title="צור קשר" 
        items={[{ label: "צור קשר", href: "/contact" }]} 
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-8 bg-white p-8 rounded-lg shadow-sm border border-slate-100">
            <div className="mb-6">
              <a href="#" className="text-xl font-bold text-primary hover:underline">מפת הגעה</a>
            </div>

            <div className="space-y-6">
              <h2 className="text-3xl font-black text-primary">משרד עורכי דין בן חמו</h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-xl">
                  <div className="p-2 bg-primary/10 rounded-full text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <p>
                    <span className="font-bold">כתובת:</span> קניון G רוטשילד 45, ראשון לציון
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xl">
                  <div className="p-2 bg-primary/10 rounded-full text-primary">
                    <Phone className="w-6 h-6" />
                  </div>
                  <p>
                    <span className="font-bold">טל':</span> 03-9608778
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xl">
                  <div className="p-2 bg-primary/10 rounded-full text-primary">
                    <Printer className="w-6 h-6" />
                  </div>
                  <p>
                    <span className="font-bold">פקס:</span> 03-9608886
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xl">
                  <div className="p-2 bg-primary/10 rounded-full text-primary">
                    <Mail className="w-6 h-6" />
                  </div>
                  <p>
                    <span className="font-bold">דוא"ל:</span> office@ybl-law.com
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  )
}