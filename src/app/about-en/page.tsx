import { Breadcrumbs } from "@/components/Breadcrumbs"
import { Sidebar } from "@/components/Sidebar"

export default function AboutEn() {
  const services = [
    "Legal services and litigation",
    "Labor discrimination (Equal Opportunities Law)",
    "Wage issues and delayed payments",
    "Drafting employment contracts and collective agreements",
    "Representation in hearings",
    "Handling the criminal aspects of labor law",
    "Lectures and training for employers",
    "Collective bargaining negotiations",
    "Representation of employers in class action lawsuits",
    "Representation in civil disputes",
    "Retirement preparation counseling for employees",
  ]

  return (
    <div dir="ltr" className="text-left">
      <Breadcrumbs 
        title="ABOUT US" 
        items={[{ label: "ABOUT US", href: "/about-en" }]} 
      />
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Content (LTR) */}
          <div className="flex-1 space-y-8 bg-white p-8 rounded-lg shadow-sm border border-slate-100">
            <h1 className="text-3xl font-black text-primary uppercase">ABOUT US</h1>
            <div className="space-y-6 text-lg leading-relaxed text-slate-700">
              <p>Our firm specializes in all aspects of labor law, including representing employees and employers in labor courts throughout the country. The firm provides close and professional legal support in all matters related to employee rights, delayed wages, pensions, national insurance, notice periods, and severance pay.</p>
              <p>Our firm is rich in litigation experience (court representation) and specializes in managing complex cases in various judicial instances. We believe that the key to success lies in combining in-depth legal knowledge, personal attention to each client, and an uncompromising pursuit of achieving the best result for them.</p>
              <p>The office is managed by Attorney Yossi Ben Hamo, who brings with him extensive professional experience, reliability, and integrity. We are committed to providing our clients with the best service, emphasizing availability, efficiency, and full transparency throughout the entire legal process.</p>
              <p>The office carefully evaluates the chances of success of lawsuits before filing them, while preparing professional legal documents and managing the case in the most precise way to achieve the goal.</p>
            </div>

            <section className="space-y-6">
              <h3 className="text-xl font-bold text-primary">The following are the services you can receive at our office:</h3>
              <ul className="space-y-3">
                {services.map((service, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="w-3 h-3 border-2 border-black mt-2 shrink-0 bg-transparent" />
                    <span className="text-lg">{service}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          
          {/* Sidebar (Force RTL for sidebar components inside an LTR page) */}
          <div className="hidden lg:block" dir="rtl">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  )
}