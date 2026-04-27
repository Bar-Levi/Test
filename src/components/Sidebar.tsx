"use client"

import * as React from "react"
import Link from "next/link"
import { Search, Users, UserPlus, Gavel, Link as LinkIcon, MessageSquare, Phone } from "lucide-react"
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
    { label: "אודותינו", href: "/about", icon: Users },
    { label: "ייעוץ למעסיקים וחברות", href: "/employers", icon: UserPlus },
    { label: "פסקי דין", href: "#", icon: Gavel },
    { label: "קישורים", href: "/links", icon: LinkIcon },
    { label: "מכתבי תודה", href: "/testimonials", icon: MessageSquare },
    { label: "צור קשר", href: "/contact", icon: Phone },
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
    <aside className="w-full lg:w-72 space-y-6" dir="rtl">
      {/* Search Field */}
      <div className="relative">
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

      {/* Vertical Nav Buttons - Styled as blue block buttons from Screenshot */}
      <nav className="flex flex-col gap-3">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Link key={item.label} href={item.href}>
              <Button
                variant="default"
                className={`w-full justify-start text-right px-4 h-12 text-md font-bold transition-all shadow-sm ${
                  pathname === item.href 
                    ? "bg-primary text-white scale-[1.02]" 
                    : "bg-primary/90 text-white hover:bg-primary"
                }`}
              >
                <Icon className="w-5 h-5 ml-3" />
                <span>{item.label}</span>
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Recent Articles section could go here if needed */}
    </aside>
  )
}
