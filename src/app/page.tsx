import type { Metadata } from 'next'
import Image from "next/image"
import Link from "next/link"
import { Sidebar } from "@/components/Sidebar"
import { Mail, ChevronRight, ChevronLeft, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel"

export const metadata: Metadata = {
  title: 'יוסי בן חמו - משרד עורכי דין | דיני עבודה וביטוח לאומי',
  description: 'משרד עורכי דין בן חמו מתמחה בדיני עבודה, ייצוג עובדים ומעסיקים, מיצוי זכויות בביטוח לאומי וליטיגציה מורכבת.',
}

export default function Home() {
  const carouselImages = [
    { url: "/law_books_scales_modern_1777268748943.png", alt: "Law Books and Scales of Justice" },
    { url: "/legal_team_modern_1777268732833.png", alt: "Modern Legal Team" },
    { url: "/legal_consultation_modern_1777268763706.png", alt: "Professional Legal Consultation" },
  ]
  const profileImage = "/lawyer_profile_new_1777269965941.png"
  const articleImage = "/legal_team_modern_1777268732833.png"

  return (
    <div className="container mx-auto px-4 py-8 mb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="main-content-card relative">
        {/* Subtle decorative element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />

        <div className="flex flex-col lg:flex-row gap-12 p-8 md:p-12">
          {/* Main Content Area */}
          <div className="flex-1 space-y-16">

            {/* Premium Image Carousel */}
            <div className="relative group overflow-hidden rounded-xl shadow-2xl border border-slate-100">
              <Carousel
                opts={{
                  align: "start",
                  loop: true,
                  slidesToScroll: 1,
                }}
                className="w-full"
              >
                <CarouselContent className="ml-0">
                  {carouselImages.map((img, idx) => (
                    <CarouselItem key={idx} className="basis-full pl-0">
                      <div className="relative aspect-[16/7] md:aspect-[21/9] w-full overflow-hidden">
                        <Image
                          src={img.url}
                          alt={img.alt}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          priority={idx === 0}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
                        <div className="absolute bottom-6 right-8 text-white">
                          <p className="text-sm font-bold tracking-widest uppercase opacity-80 mb-1">Expertise & Integrity</p>
                          <h2 className="text-2xl font-black">{img.alt}</h2>
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                {/* Modern Navigation Buttons */}
                <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 pointer-events-none">
                  <CarouselNext className="pointer-events-auto h-12 w-12 rounded-full border-none bg-white/20 hover:bg-white/40 backdrop-blur-md text-white transition-all shadow-xl">
                    <ChevronRight className="h-8 w-8" />
                  </CarouselNext>
                  <CarouselPrevious className="pointer-events-auto h-12 w-12 rounded-full border-none bg-white/20 hover:bg-white/40 backdrop-blur-md text-white transition-all shadow-xl">
                    <ChevronLeft className="h-8 w-8" />
                  </CarouselPrevious>
                </div>
              </Carousel>
            </div>

            {/* Intro Content with Profile */}
            <article className="relative">
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                {/* Mobile/Tablet Profile Image */}
                <div className="lg:hidden w-full flex justify-center mb-4">
                  <div className="relative w-48 h-48 rounded-full overflow-hidden border-8 border-slate-50 shadow-2xl ring-4 ring-primary/10">
                    <Image
                      src={profileImage}
                      alt="עו''ד יוסי בן חמו"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="flex-1 space-y-6">
                  <div className="inline-flex items-center gap-3 text-primary mb-2">
                    <div className="h-[2px] w-12 bg-primary" />
                    <span className="font-black text-sm tracking-widest uppercase">Welcome to the firm</span>
                  </div>

                  <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-[1.1] text-balance">
                    משרד עורכי דין בן חמו מעניק <span className="text-primary underline decoration-primary/20">טווח רחב</span> של שירותים משפטיים
                  </h2>

                  <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed font-medium">
                    <p className="mb-6 first-letter:text-5xl first-letter:font-black first-letter:text-primary first-letter:ml-3 first-letter:float-right">
                      משרד עורכי דין בן חמו מעניק טווח רחב של שירותים משפטיים בתחומי דיני עבודה ושונים ובכלל זה הלנת שכר, שעות נוספות, תנאים סוציאליים, פנסיה, קרן השתלמות, פיצויי פיטורים, זכויות הקבועות בהסכמים קיבוציים/אישיים, ייצוג בבתי הדין לעבודה, תביעות לביטוח לאומי לרבות עררים למל''ל וערעורים לביה''ד לעבודה וכן תביעות אובדן כושר עבודה.
                    </p>

                    {/* Desktop Integrated Profile */}
                    <div className="hidden lg:block float-left ml-8 mb-4 w-64 h-64 relative">
                      <div className="absolute inset-0 bg-primary/10 rounded-full scale-110 -z-10 animate-pulse" />
                      <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-2xl shadow-primary/20">
                        <Image
                          src={profileImage}
                          alt="עו''ד יוסי בן חמו"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <p className="mb-6">
                      למשרד ניסיון עשיר בייצוג עובדים ומעסיקים במגוון רחב של סוגיות בתחומי דיני עבודה והוא מעודכן בכל עת בחידושי הפסיקה ועדכוני החקיקה. כמו כן, השירותים המשפטיים המקיפים בתחום משפטי אחד לצד היחס האישי והאדיב הניתנים לכל לקוח, תורמים לחיזוק המוניטין של המשרד כמשרד ממוקד ומקצועי השם את הלקוח במרכז העשייה.
                    </p>

                    <p className="mb-6 font-bold text-slate-900 border-r-4 border-primary pr-6 py-2 bg-primary/5 rounded-l-sm">
                      בראש המשרד עומד עורך דין מקצועי ואמין בעל היכרות מעמיקה בתחומים דיני עבודה, דיני הביטוח הלאומי ודיני הביטוח בפרט (אובדן כושר עבודה). כמו כן, המשרד מסתייע במומחים מתחומי הרפואה השונים, המגדילים בעשרות מונים את סיכויי הלקוחות לממש את זכויותיהם.
                    </p>
                  </div>

                  <div className="pt-8">
                    <Link href="/about">
                      <Button variant="outline" className="group border-2 border-primary text-primary hover:bg-primary hover:text-white font-black px-8 py-6 text-lg rounded-sm transition-all flex items-center gap-3">
                        לפרופיל המלא לחצו כאן
                        <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-5px] transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </article>

            {/* Articles Section - Modern Design */}
            <div className="pt-16 border-t border-slate-100">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-10 bg-primary rounded-full" />
                  <h3 className="text-3xl font-black text-slate-900 tracking-tight">מאמרים ועדכונים</h3>
                </div>
                <Link href="/links" className="text-primary font-bold hover:underline">כל המאמרים</Link>
              </div>

              <div className="grid md:grid-cols-1 gap-12">
                <div className="flex flex-col lg:flex-row gap-10 group cursor-pointer bg-slate-50/50 p-6 rounded-xl hover:bg-white hover:shadow-2xl transition-all duration-300 border border-transparent hover:border-slate-100">
                  <div className="relative w-full lg:w-[400px] aspect-[16/9] lg:aspect-square rounded-lg overflow-hidden shadow-lg shrink-0">
                    <Image
                      src={articleImage}
                      alt="מגמה חדשה"
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-sm shadow-md">חדש</div>
                  </div>
                  <div className="flex flex-col justify-center space-y-4">
                    <h4 className="text-2xl font-black text-slate-900 group-hover:text-primary transition-colors">מגמה חדשה באופן בחירת עורך דין</h4>
                    <p className="text-slate-600 leading-relaxed text-lg line-clamp-4">
                      מגמה חדשה באופן בחירת עורך דין - התמחות ייחודית" מאת: עורך דין ועוד - הפורטל המשפטי המקיף ברשת מבוא במקום. המגמה מצביעה על עלייה בחשיבות ההתמחות הספציפית בעולם המשפטי המודרני, שבו מורכבות ההליכים מחייבת מומחיות עמוקה בכל נישה...
                    </p>
                    <Link href="#" className="text-primary font-black flex items-center gap-2 group-hover:gap-4 transition-all">
                      קרא עוד
                      <ArrowLeft className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* High-Impact CTA Button */}
            <div className="pt-12">
              <Link href="/contact" className="block w-full group">
                <div className="relative overflow-hidden bg-[#1D68AD] hover:bg-[#154e83] text-white p-10 md:p-14 rounded-xl flex flex-col md:flex-row items-center justify-center gap-10 shadow-[0_20px_50px_rgba(29,104,173,0.4)] transition-all duration-500 hover:scale-[1.01] ring-1 ring-white/10">
                  <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:250%_250%] animate-[shimmer_3s_infinite]" />

                  <div className="relative z-10 p-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
                    <Mail className="w-16 h-16 md:w-20 md:h-20 text-white animate-bounce-slow" />
                  </div>

                  <div className="relative z-10 text-center md:text-right space-y-3">
                    <h3 className="text-3xl md:text-4xl font-black leading-tight">לקביעת פגישת ייעוץ משפטי</h3>
                    <p className="text-lg md:text-xl font-bold text-[#19A0CC]">מלא/י את פרטיך ואת פרטי הפנייה ונחזור אליך במהירות</p>
                  </div>

                  <div className="relative z-10 h-16 w-16 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white text-white group-hover:text-primary transition-all">
                    <ArrowLeft className="w-10 h-10" />
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Desktop Sidebar with Sticky Behavior */}
          <div className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-8">
              <Sidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

