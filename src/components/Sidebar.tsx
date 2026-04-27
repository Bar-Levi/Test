"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, Users, UserPlus, Gavel, Link as LinkIcon, MessageSquare, Phone, Mail, FileText, LayoutGrid } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { siteContent } from "@/lib/site-content"
import { enhancedContentSearch } from "@/ai/flows/enhanced-content-search"
import { usePathname } from "next/navigation"

export function Sidebar() {
  const [query, setQuery] = React.useState("")
  const [results, setResults] = React.useState<any[]>([])
  const [isSearching, setIsSearching] = React.useState(false)
  const pathname = usePathname()

  const sidebarButtons = [
    { label: "אודותינו", href: "/about", icon: Users },
    { label: "ייעוץ למעסיקים וחברות", href: "/employers", icon: UserPlus },
    { label: "פסקי דין", href: "/rulings", icon: Gavel },
    { label: "קישורים", href: "/links", icon: LinkIcon },
    { label: "מכתבי תודה", href: "/testimonials", icon: MessageSquare },
    { label: "צור קשר", href: "/contact", icon: Mail },
  ]

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query) return
    setIsSearching(true)
    try {
      const searchOutput = await enhancedContentSearch({
        query,
        siteContent: siteContent.map(c => ({ id: c.id, title: c.title, content: c.content }))
      })
      setResults(searchOutput.results)
    } catch (error) {
      console.error("Search failed", error)
    } finally {
      setIsSearching(false)
    }
  }

  return (
    <aside className="w-full lg:w-80 space-y-8" dir="rtl">
      {/* Search Field - Styled to match original position but modernized */}
      <div className="relative">
        <form onSubmit={handleSearch} className="relative group">
          <Input
            placeholder="חיפוש"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-right pr-4 pl-10 bg-white/90 backdrop-blur-sm border-slate-200 h-10 rounded-sm focus:ring-primary focus:border-primary transition-all shadow-sm"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute left-0 top-0 h-full px-3 text-slate-400 group-hover:text-primary transition-colors"
            type="submit"
          >
            <Search className="w-4 h-4" />
          </Button>
        </form>
        {results.length > 0 && (
          <div className="absolute top-full right-0 w-full mt-2 bg-white p-4 border rounded-md shadow-2xl z-50 text-sm animate-in fade-in zoom-in duration-200 border-primary/20">
            <div className="flex justify-between items-center mb-3">
              <span className="font-bold text-primary">תוצאות חיפוש:</span>
              <button onClick={() => setResults([])} className="text-xs text-muted-foreground hover:text-primary underline">נקה</button>
            </div>
            <div className="max-h-[300px] overflow-y-auto space-y-3">
              {results.map((res: any) => (
                <div key={res.id} className="border-b last:border-0 pb-2 mb-2 last:mb-0 hover:bg-slate-50 p-1 rounded-sm transition-colors">
                  <Link href={`/${res.id}`} className="font-semibold text-primary hover:underline block">{res.title}</Link>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{res.snippet}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <nav className="flex flex-col gap-2.5">
        {sidebarButtons.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link key={item.label} href={item.href}>
              <Button
                variant="default"
                className={`w-full justify-start text-right px-5 h-12 text-base font-bold transition-all duration-300 rounded-sm shadow-md group ${isActive
                  ? "bg-primary text-white scale-[1.03] shadow-primary/30 z-10"
                  : "bg-[#1D68AD] text-white hover:bg-[#154e83] hover:translate-x-[-4px]"
                  }`}
              >
                <Icon className={`w-5 h-5 ml-4 transition-transform group-hover:scale-110`} />
                <span>{item.label}</span>
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Profile / Person Photo Section - As seen in original site */}
      <div className="flex flex-col items-center gap-4 p-6 bg-white/5 backdrop-blur-md rounded-lg border border-white/10 shadow-xl overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg ring-2 ring-primary/20">
          <Image
            src="/lawyer_profile_new_1777269965941.png"
            alt="עו''ד יוסי בן חמו"
            fill
            className="object-cover"
            onError={(e) => {
              // Fallback if image doesn't load
              e.currentTarget.src = "/law_firm_logo_new_1777269954778.png"
            }}
          />
        </div>
        <div className="text-center z-10">
          <p className="text-white font-black text-xl leading-tight">עו"ד יוסי בן חמו</p>
          <p className="text-[#19A0CC] text-sm font-bold uppercase tracking-wider mt-1">Founding Partner</p>
        </div>
      </div>

      {/* New Articles List */}
      <section className="bg-white/90 backdrop-blur-sm p-5 rounded-sm shadow-sm border border-slate-100">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-5 h-5 text-primary" />
          <h3 className="text-primary font-black text-lg">מאמרים חדשים</h3>
        </div>
        <ul className="space-y-3 pr-1">
          <li className="flex items-start gap-3 text-sm group">
            <div className="w-2 h-2 bg-primary mt-1.5 shrink-0 rounded-full group-hover:scale-125 transition-transform" />
            <Link href="#" className="text-slate-700 hover:text-primary font-bold transition-colors leading-tight">מגמה חדשה באופן בחירת עורך דין</Link>
          </li>
        </ul>
      </section>

      {/* Consultation Info */}
      <section className="bg-primary/5 p-5 rounded-sm border border-primary/10">
        <div className="flex gap-4 items-start">
          <div className="p-2 bg-white rounded-md shadow-sm">
            <Phone className="w-5 h-5 text-primary" />
          </div>
          <p className="text-sm text-slate-800 leading-relaxed font-medium">
            <span className="font-black text-primary block mb-1">פגישות ייעוץ</span>
            פגישות הייעוץ במשרד כרוכות בתשלום בהתאם לתעריפים הנהוגים במשרד.
          </p>
        </div>
      </section>
    </aside>
  )
}

