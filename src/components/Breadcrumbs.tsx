"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"

interface BreadcrumbsProps {
  title: string
  items: { label: string; href: string }[]
}

export function Breadcrumbs({ title, items }: BreadcrumbsProps) {
  return (
    <div className="w-full bg-[#13396A] text-white py-6 mb-8" dir="rtl">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <h2 className="text-2xl md:text-3xl font-black">{title}</h2>
        <nav className="flex items-center gap-2 text-sm md:text-md opacity-80">
          <Link href="/" className="hover:underline">דף הבית</Link>
          {items.map((item) => (
            <React.Fragment key={item.href}>
              <ChevronLeft className="w-4 h-4" />
              <Link href={item.href} className="hover:underline">
                {item.label}
              </Link>
            </React.Fragment>
          ))}
        </nav>
      </div>
    </div>
  )
}
