"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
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
    <header className="w-full text-white py-6 md:py-10" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-6 group hover:opacity-90 transition-opacity">
            <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white p-2 rounded-sm shadow-xl ring-4 ring-white/10">
              <Image
                src="/law_firm_logo_new_1777269954778.png"
                alt="יוסי בן חמו לוגו"
                fill
                className="object-contain p-1"
              />
            </div>
            <div className="flex flex-col items-start text-right">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-none text-white drop-shadow-md">
                יוסי בן חמו, משרד עו"ד
              </h1>
              <p className="text-sm md:text-base lg:text-lg font-bold opacity-90 tracking-[0.15em] uppercase mt-1 text-[#19A0CC]">
                YOSSI BEN HAMO LAW OFFICE
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-white/5 backdrop-blur-md p-1.5 rounded-md border border-white/10 shadow-xl">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href}>
                <span
                  className={`px-4 xl:px-6 py-2.5 rounded-sm text-sm xl:text-base font-bold transition-all duration-300 block ${pathname === item.href
                      ? "bg-primary text-white shadow-lg translate-y-[-1px]"
                      : "text-white hover:bg-white/10 hover:translate-y-[-1px]"
                    }`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden absolute left-4 top-8 md:top-10">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20 h-10 w-10">
                  <Menu className="h-8 w-8" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85%] max-w-[400px] p-0 bg-[#0a2d4d] border-white/10 text-white">
                <div className="flex flex-col h-full" dir="rtl">
                  <div className="p-6 border-b border-white/10 flex justify-between items-center bg-[#1d68ad]">
                    <h2 className="text-xl font-black">תפריט ניווט</h2>
                  </div>
                  <nav className="flex flex-col gap-1 p-4 overflow-y-auto">
                    {navItems.map((item) => (
                      <Link key={item.label} href={item.href}>
                        <div
                          className={`px-5 py-4 rounded-md text-lg font-bold transition-all flex justify-between items-center ${pathname === item.href
                              ? "bg-white text-[#1d68ad] shadow-lg"
                              : "text-white hover:bg-white/5"
                            }`}
                        >
                          <span>{item.label}</span>
                          {pathname === item.href && <div className="w-2 h-2 rounded-full bg-[#1d68ad]" />}
                        </div>
                      </Link>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}

