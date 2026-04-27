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
    <header className="w-full text-white py-8" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Logo & Brand */}
          <div className="flex items-center gap-5 group">
            <div className="p-3 border-2 border-white/30 rounded-sm bg-white/5 backdrop-blur-sm">
              <Building2 className="w-12 h-12 text-white" />
            </div>
            <div className="flex flex-col items-start text-right">
              <h1 className="text-3xl md:text-4xl font-black tracking-tight leading-none shadow-text">
                יוסי בן חמו, משרד עו"ד
              </h1>
              <p className="text-sm md:text-base font-bold opacity-80 tracking-[0.2em] uppercase mt-1">
                YOSSI BEN HAMO LAW OFFICE
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-2 bg-black/20 backdrop-blur-md p-1.5 rounded-sm border border-white/10 shadow-2xl">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href}>
                <span
                  className={`px-5 py-2.5 rounded-sm text-sm font-black transition-all duration-300 ${
                    pathname === item.href
                      ? "bg-primary text-white shadow-[0_0_20px_rgba(0,102,255,0.4)]"
                      : "text-white hover:bg-white/15"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden absolute left-4 top-10">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 h-12 w-12">
                  <Menu className="h-10 w-10" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-6 bg-[#001a4d] border-white/10 text-white overflow-y-auto">
                <div className="flex flex-col gap-6 mt-12" dir="rtl">
                   <div className="border-b border-white/10 pb-4">
                     <h2 className="text-xl font-black mb-6 border-r-4 border-primary pr-3">ניווט מהיר</h2>
                      <nav className="flex flex-col gap-3">
                        {navItems.map((item) => (
                          <Link key={item.label} href={item.href}>
                             <div
                                className={`px-4 py-4 rounded-sm text-lg font-bold transition-all ${
                                  pathname === item.href
                                    ? "bg-primary text-white shadow-lg"
                                    : "bg-white/5 text-white hover:bg-white/10"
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
