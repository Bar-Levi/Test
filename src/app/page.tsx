import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Sidebar } from "@/components/Sidebar"
import { Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel"

export default function Home() {
  const images = [
    PlaceHolderImages.find(img => img.id === "books"),
    PlaceHolderImages.find(img => img.id === "team"),
    PlaceHolderImages.find(img => img.id === "gavel"),
  ]
  const profileImage = PlaceHolderImages.find(img => img.id === "profile")
  const articleImage = PlaceHolderImages.find(img => img.id === "team")

  return (
    <div className="container mx-auto px-4 py-4 mb-12">
      <div className="main-content-card p-6 md:p-10 relative">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content Area */}
          <div className="flex-1 space-y-10">
            {/* Image Carousel */}
            <div className="relative w-full px-1 md:px-12">
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent className="-ml-1">
                  {images.map((img, idx) => (
                    <CarouselItem key={idx} className="pl-1 basis-full">
                      <div className="relative aspect-[21/9] rounded-sm overflow-hidden border border-slate-100 shadow-sm">
                        <Image
                          src={img?.imageUrl || `https://picsum.photos/seed/${idx}/800/400`}
                          alt={img?.description || "Law office"}
                          fill
                          className="object-cover"
                          data-ai-hint={img?.imageHint || "legal"}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex absolute -right-4 h-12 w-12 shadow-md bg-white hover:bg-slate-50 border-slate-200" />
                <CarouselNext className="hidden md:flex absolute -left-4 h-12 w-12 shadow-md bg-white hover:bg-slate-50 border-slate-200" />
              </Carousel>
            </div>

            {/* Intro Text Block with Integrated Profile */}
            <article className="relative text-lg leading-relaxed text-slate-800">
              <div className="flex flex-col md:block">
                <div className="md:float-left md:ml-6 mb-4 md:mb-2 text-center">
                  <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-slate-100 shadow-lg mx-auto">
                    <Image
                      src={profileImage?.imageUrl || "https://picsum.photos/seed/profile/200/200"}
                      alt="עו''ד יוסי בן חמו"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                
                <p className="mb-6 font-semibold text-primary text-xl">
                  משרד עורכי דין בן חמו מעניק טווח רחב של שירותים משפטיים בתחומי דיני עבודה...
                </p>
                
                <p className="mb-6">
                  משרד עורכי דין בן חמו מעניק טווח רחב של שירותים משפטיים בתחומי דיני עבודה ושונים ובכלל זה הלנת שכר, שעות נוספות, תנאים סוציאליים, פנסיה, קרן השתלמות, פיצויי פיטורים, זכויות הקבועות בהסכמים קיבוציים/אישיים, ייצוג בבתי הדין לעבודה, תביעות לביטוח לאומי לרבות עררים למל''ל וערעורים לביה''ד לעבודה וכן תביעות אובדן כושר עבודה.
                </p>
                
                <p className="mb-6">
                  למשרד ניסיון עשיר בייצוג עובדים ומעסיקים במגוון רחב של סוגיות בתחומי דיני עבודה והוא מעודכן בכל עת בחידושי הפסיקה ועדכוני החקיקה. כמו כן, השירותים המשפטיים המקיפים בתחום משפטי אחד לצד היחס האישי והאדיב הניתנים לכל לקוח, תורמים לחיזוק המוניטין של המשרד כמשרד ממוקד ומקצועי השם את הלקוח במרכז העשייה.
                </p>
                
                <p className="mb-6">
                  בראש המשרד עומד עורך דין מקצועי ואמין בעל היכרות מעמיקה בתחומים דיני עבודה, דיני הביטוח הלאומי ודיני הביטוח בפרט (אובדן כושר עבודה). כמו כן, המשרד מסתייע במומחים מתחומי הרפואה השונים, המגדילים בעשרות מונים את סיכויי הלקוחות לממש את זכויותיהם.
                </p>

                <div className="pt-4 clear-both">
                  <Link href="/about" className="text-primary font-black hover:underline inline-flex items-center gap-2">
                    לפרופיל המלא לחצו כאן
                  </Link>
                </div>
              </div>
            </article>

            {/* Articles Section */}
            <div className="border-t pt-8 space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-primary uppercase">מאמרים</h3>
              </div>
              <div className="flex flex-col md:flex-row gap-6">
                <div className="relative w-full md:w-64 aspect-video rounded-sm overflow-hidden shadow-sm border border-slate-100">
                  <Image
                    src={articleImage?.imageUrl || "https://picsum.photos/seed/articles/600/400"}
                    alt="מאמר חדש"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 space-y-3">
                  <h4 className="text-xl font-bold text-primary">מגמה חדשה</h4>
                  <p className="text-slate-700 leading-relaxed text-md">
                    מגמה חדשה באופן בחירת עורך דין - התמחות ייחודית" מאת: עורך דין ועוד - הפורטל המשפטי המקיף ברשת מבוא במקום. המגמה מצביעה על עלייה בחשיבות ההתמחות הספציפית בעולם המשפטי המודרני...
                  </p>
                  <Link href="#" className="text-primary font-bold text-sm flex items-center gap-1 hover:underline">
                    קרא עוד ←
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom CTA Button */}
            <div className="pt-8 flex justify-center">
              <Link href="/contact" className="w-full">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white py-10 text-xl md:text-2xl font-black rounded-sm flex items-center justify-center gap-4 shadow-xl transition-all hover:scale-[1.01]">
                  <Mail className="w-10 h-10 shrink-0" />
                  <span className="leading-tight text-center">לקביעת פגישת ייעוץ אנא מלא/י את פרטיך ואת פרטי הפנייה ונחזור אליך במהירות</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Desktop Sidebar */}
          <div className="hidden lg:block">
            <Sidebar />
          </div>
        </div>
      </div>
    </div>
  )
}
