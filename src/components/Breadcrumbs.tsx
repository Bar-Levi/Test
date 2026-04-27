"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronLeft, Home } from "lucide-react"

interface BreadcrumbsProps {
  title: string
  items: { label: string; href: string }[]
}

export function Breadcrumbs({ title, items }: BreadcrumbsProps) {
  return (
    <div className="w-full bg-[#1D68AD] text-white py-12 mb-0 shadow-2xl relative overflow-hidden" dir="rtl">
      {/* Decorative gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight drop-shadow-md">{title}</h2>
        <nav className="flex items-center gap-3 text-base md:text-lg bg-white/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 shadow-lg">
          <Link href="/" className="hover:text-[#19A0CC] transition-colors flex items-center gap-2">
            <Home className="w-5 h-5" />
            <span>דף הבית</span>
          </Link>
          {items.map((item) => (
            <React.Fragment key={item.href}>
              <ChevronLeft className="w-5 h-5 opacity-50" />
              <Link href={item.href} className="hover:text-[#19A0CC] transition-colors font-bold">
                {item.label}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>
  )
}

