"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Sidebar } from "./Sidebar"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export function Header() {
  const pathname = usePathname()
  const profileImage = PlaceHolderImages.find(img => img.id === "profile")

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
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm border-b" dir="rtl">
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          {/* Logo Section (Right) */}
          <div className="flex items-center gap-4">
            <div className="relative w-12 h-12 rounded-full overflow-hidden border border-primary/10">
              <Image
                src={profileImage?.imageUrl || "https://picsum.photos/seed/profile/100/100"}
                alt="Logo"
                fill
                className="object-cover"
                data-ai-hint="professional man"
              />
            </div>
            <h1 className="text-xl md:text-2xl font-black text-primary tracking-tight">
              YOSSI BEN HAMO <span className="text-accent">LAW OFFICE</span>
            </h1>
          </div>

          {/* Desktop Nav (Left) */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href}>
                <span
                  className={`px-4 py-2 rounded-sm text-sm font-medium transition-colors ${
                    pathname === item.href
                      ? "bg-primary text-white"
                      : "text-primary hover:bg-secondary"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Mobile Menu (Hamburger) */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-primary">
                  <Menu className="h-8 w-8" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] p-6 bg-white overflow-y-auto">
                <div className="flex flex-col gap-8 mt-8" dir="rtl">
                   <div className="border-b pb-4">
                     <h2 className="text-lg font-bold text-primary mb-4">ניווט מהיר</h2>
                      <nav className="flex flex-col gap-2">
                        {navItems.map((item) => (
                          <Link key={item.label} href={item.href}>
                             <div
                                className={`px-4 py-3 rounded-md text-md transition-colors ${
                                  pathname === item.href
                                    ? "bg-primary text-white"
                                    : "bg-secondary text-primary"
                                }`}
                              >
                                {item.label}
                              </div>
                          </Link>
                        ))}
                      </nav>
                   </div>
                   <Sidebar />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}