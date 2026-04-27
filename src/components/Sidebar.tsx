"use client"

import * as React from "react"
import Link from "next/link"
import { Search } from "lucide-react"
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
    { label: "אודותינו", href: "/about" },
    { label: "ייעוץ למעסיקים וחברות", href: "/employers" },
    { label: "פסקי דין", href: "#" },
    { label: "קישורים", href: "/links" },
    { label: "מכתבי תודה", href: "/testimonials" },
    { label: "צור קשר", href: "/contact" },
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
      {/* Search Field */}
      <div className="space-y-2">
        <form onSubmit={handleSearch} className="relative">
          <Input
            placeholder="חיפוש"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10 text-right pr-4"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute left-0 top-0 h-full px-2"
            type="submit"
          >
            <Search className="w-4 h-4 text-muted-foreground" />
          </Button>
        </form>
        {results.length > 0 && (
          <div className="bg-white p-4 border rounded-md shadow-sm space-y-2 text-sm animate-in fade-in zoom-in duration-200">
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

      {/* Vertical Nav */}
      <nav className="flex flex-col gap-2">
        {navItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <Button
              variant={pathname === item.href ? "default" : "secondary"}
              className={`w-full justify-between text-right px-4 h-12 text-md transition-all ${
                pathname === item.href ? "bg-primary text-white" : "bg-primary text-white hover:bg-accent"
              }`}
            >
              <span>{item.label}</span>
              <div className="w-2 h-2 bg-white/20 rounded-full" />
            </Button>
          </Link>
        ))}
      </nav>

      {/* Recent Articles */}
      <section className="space-y-4">
        <h3 className="text-primary font-bold text-lg border-b border-primary/20 pb-2">מאמרים חדשים</h3>
        <ul className="space-y-2">
          <li className="flex items-center gap-2 group cursor-pointer">
            <div className="w-2 h-2 bg-black shrink-0" />
            <span className="text-md group-hover:text-primary transition-colors">מגמה חדשה</span>
          </li>
        </ul>
      </section>

      {/* Consultation Info */}
      <section className="space-y-4">
        <h3 className="text-primary font-bold text-lg border-b border-primary/20 pb-2">פגישות ייעוץ</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          פגישות הייעוץ במשרד כרוכות בתשלום בהתאם לתעריפים הנהוגים במשרד.
        </p>
      </section>
    </aside>
  )
}