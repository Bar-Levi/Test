"use client"

import * as React from "react"
import { Accessibility, MousePointer2, Type } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export function AccessibilityIcon() {
  const [highContrast, setHighContrast] = React.useState(false)
  const [largeText, setLargeText] = React.useState(false)

  React.useEffect(() => {
    if (highContrast) {
      document.body.classList.add('accessibility-high-contrast')
    } else {
      document.body.classList.remove('accessibility-high-contrast')
    }

    if (largeText) {
      document.body.classList.add('accessibility-large-text')
    } else {
      document.body.classList.remove('accessibility-large-text')
    }
  }, [highContrast, largeText])

  return (
    <div className="fixed bottom-8 right-8 z-50">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 shadow-2xl transition-transform hover:scale-110"
          >
            <Accessibility className="w-8 h-8 text-white" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-4" align="end" side="top">
          <div className="space-y-4">
            <h4 className="font-bold border-b pb-2 text-right">נגישות</h4>
            <div className="flex flex-col gap-2">
              <Button
                variant={highContrast ? "default" : "outline"}
                className="justify-between w-full"
                onClick={() => setHighContrast(!highContrast)}
              >
                <MousePointer2 className="w-4 h-4" />
                <span>ניגודיות גבוהה</span>
              </Button>
              <Button
                variant={largeText ? "default" : "outline"}
                className="justify-between w-full"
                onClick={() => setLargeText(!largeText)}
              >
                <Type className="w-4 h-4" />
                <span>הגדלת טקסט</span>
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}