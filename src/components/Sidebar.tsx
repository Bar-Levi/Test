"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Search, Users, UserPlus, Gavel, Link as LinkIcon, MessageSquare, Phone, Mail } from "lucide-react"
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

  const navItems = [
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
    <aside className="w-full lg:w-72 space-y-8" dir="rtl">
      {/* Action Buttons */}
      <nav className="flex flex-col gap-3">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.label} href={item.href}>
              <Button
                variant="default"
                className={`w-full justify-start text-right px-4 h-12 text-md font-bold transition-all shadow-md ${
                  pathname === item.href 
                    ? "bg-primary text-white scale-[1.02]" 
                    : "bg-primary text-white hover:bg-primary/90"
                }`}
              >
                <Icon className="w-5 h-5 ml-3" />
                <span>{item.label}</span>
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* New Articles Section */}
      <section className="space-y-4">
        <h3 className="text-primary font-bold text-lg border-b pb-1">מאמרים חדשים</h3>
        <ul className="space-y-2 pr-2">
          <li className="flex items-start gap-2 text-sm group">
            <div className="w-1.5 h-1.5 bg-black mt-2 shrink-0" />
            <Link href="#" className="text-slate-700 hover:text-primary transition-colors">מגמה חדשה</Link>
          </li>
        </ul>
      </section>

      {/* Consultation Meetings Section */}
      <section className="space-y-4">
        <h3 className="text-primary font-bold text-lg border-b pb-1">פגישות ייעוץ</h3>
        <div className="flex gap-3 items-start">
          <div className="relative w-12 h-12 shrink-0">
             {/* Using an inline SVG for the lawyer/person icon to match screenshot */}
             <svg viewBox="0 0 100 100" className="w-full h-full text-slate-400">
               <path fill="currentColor" d="M50 50c11 0 20-9 20-20s-9-20-20-20-20 9-20 20 9 20 20 20zm0 10c-16.6 0-30 13.4-30 30v5h60v-5c0-16.6-13.4-30-30-30z" />
               <path fill="#4da6ff" d="M70 70c5 0 10 5 10 10s-5 10-10 10-10-5-10-10 5-10 10-10z" />
             </svg>
          </div>
          <p className="text-sm text-slate-700 leading-snug">
            פגישות הייעוץ במשרד כרוכות בתשלום בהתאם לתעריפים הנהוגים במשרד.
          </p>
        </div>
      </section>

      {/* Search Field */}
      <div className="relative pt-4 border-t">
        <form onSubmit={handleSearch} className="relative">
          <Input
            placeholder="חיפוש"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="text-right pr-4 bg-slate-50 border-slate-200"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute left-0 top-0 h-full px-2"
            type="submit"
          >
            <Search className="w-4 h-4 text-slate-400" />
          </Button>
        </form>
        {results.length > 0 && (
          <div className="absolute top-full right-0 w-full mt-2 bg-white p-4 border rounded-md shadow-xl z-50 text-sm animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-primary">תוצאות חיפוש:</span>
              <button onClick={() => setResults([])} className="text-xs text-muted-foreground hover:text-primary underline">נקה</button>
            </div>
            {results.map((res: any) => (
              <div key={res.id} className="border-b last:border-0 pb-2 mb-2 last:mb-0">
                <Link href={`/${res.id}`} className="font-semibold text-primary hover:underline">{res.title}</Link>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{res.snippet}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  )
}
