"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Building2, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  const pathname = usePathname()

  const navItems = [
    { label: "דף הבית", href: "/" },
    { label: "אודותינו", href: "/about" },
    { label: "About us", href: "/about-en" },
    { label: "ייעוץ למעסיקים וחברות", href: "/employers" },
    { label: "קישורים", href: "/links" },
    { label: "מכתבי תודה", href: "/testimonials" },
    { label: "צור קשר", href: "/contact" },
  ]

  return (
    <header className="w-full text-white py-6" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Logo & Brand (Top Right on Mobile, Right on Desktop) */}
          <div className="flex items-center gap-4 group">
            <div className="flex flex-col items-end">
              <h1 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
                יוסי בן חמו, משרד עו"ד
              </h1>
              <p className="text-sm font-bold opacity-90 tracking-widest uppercase">
                YOSSI BEN HAMO LAW OFFICE
              </p>
            </div>
            <div className="p-2 border-2 border-white/20 rounded-md">
              <Building2 className="w-10 h-10 text-white" />
            </div>
          </div>

          {/* Desktop Nav (Centered) */}
          <nav className="hidden lg:flex items-center gap-1 bg-black/10 backdrop-blur-sm p-1 rounded-lg">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href}>
                <span
                  className={`px-4 py-2 rounded-md text-sm font-bold transition-all ${
                    pathname === item.href
                      ? "bg-primary text-white shadow-lg"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden absolute left-4 top-8">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <Menu className="h-8 w-8" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-6 bg-slate-900 border-slate-800 text-white overflow-y-auto">
                <div className="flex flex-col gap-6 mt-8" dir="rtl">
                   <div className="border-b border-white/10 pb-4">
                     <h2 className="text-lg font-bold mb-4">ניווט מהיר</h2>
                      <nav className="flex flex-col gap-2">
                        {navItems.map((item) => (
                          <Link key={item.label} href={item.href}>
                             <div
                                className={`px-4 py-3 rounded-md text-md transition-colors ${
                                  pathname === item.href
                                    ? "bg-primary text-white"
                                    : "bg-white/5 text-white"
                                }`}
                              >
                                {item.label}
                              </div>
                          </Link>
                        ))}
                      </nav>
                   </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
