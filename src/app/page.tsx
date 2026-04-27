import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Sidebar } from "@/components/Sidebar"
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

  return (
    <div className="container mx-auto px-4 py-4 mb-12">
      <div className="main-content-card p-6 md:p-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Main Content Area */}
          <div className="flex-1 space-y-10">
            {/* Image Carousel */}
            <div className="relative w-full px-12">
              <Carousel opts={{ align: "start", loop: true }} className="w-full">
                <CarouselContent className="-ml-2 md:-ml-4">
                  {images.map((img, idx) => (
                    <CarouselItem key={idx} className="pl-2 md:pl-4 basis-full md:basis-1/2">
                      <div className="relative aspect-[16/9] rounded-lg overflow-hidden border border-slate-100 shadow-sm">
                        <Image
                          src={img?.imageUrl || `https://picsum.photos/seed/${idx}/600/400`}
                          alt={img?.description || "Law office"}
                          fill
                          className="object-cover"
                          data-ai-hint={img?.imageHint || "legal"}
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="absolute -right-4 h-12 w-12 shadow-md bg-white hover:bg-slate-50 border-slate-200" />
                <CarouselNext className="absolute -left-4 h-12 w-12 shadow-md bg-white hover:bg-slate-50 border-slate-200" />
              </Carousel>
            </div>

            {/* Intro Text Block with Integrated Profile */}
            <article className="relative text-lg leading-relaxed text-slate-800">
              <div className="flex flex-col md:block">
                <div className="md:float-left md:ml-6 mb-4 md:mb-2 text-center">
                  <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-slate-100 shadow-lg mx-auto">
                    <Image
                      src={profileImage?.imageUrl || "https://picsum.photos/seed/profile/160/160"}
                      alt="עו''ד יוסי בן חמו"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                
                <p className="mb-6 font-medium">
                  משרד עורכי דין בן חמו מעניק טווח רחב של שירותים משפטיים בתחומי דיני עבודה ושונים ובכלל זה הלנת שכר, שעות נוספות, תנאים סוציאליים, פנסיה, קרן השתלמות, פיצויי פיטורים, זכויות הקבועות בהסכמים קיבוציים/אישיים, ייצוג בבתי הדין לעבודה, תביעות לביטוח לאומי לרבות עררים למל''ל וערעורים לביה''ד לעבודה וכן תביעות אובדן כושר עבודה.
                </p>
                
                <p className="mb-6">
                  למשרד ניסיון עשיר בייצוג עובדים ומעסיקים במגוון רחב של סוגיות בתחומי דיני עבודה והוא מעודכן בכל עת בחידושי הפסיקה ועדכוני החקיקה. כמו כן, השירותים המשפטיים המקיפים בתחום משפטי אחד לצד היחס האישי והאדיב הניתנים לכל לקוח, תורמים לחיזוק המוניטין של המשרד כמשרד ממוקד ומקצועי השם את הלקוח במרכז העשייה.
                </p>
                
                <p className="mb-6">
                  בראש המשרד עומד עורך דין מקצועי ואמין בעל היכרות מעמיקה בתחומים דיני עבודה, דיני הביטוח הלאומי ודיני הביטוח בפרט (אובדן כושר עבודה). כמו כן, המשרד מסתייע במומחים מתחומי הרפואה השונים, המגדילים בעשרות מונים את סיכויי הלקוחות לממש את זכויותיהם.
                </p>

                <div className="pt-4 clear-both">
                  <Link href="/about" className="text-primary font-bold hover:underline inline-flex items-center gap-2">
                    לפרופיל המלא לחצו כאן
                  </Link>
                </div>
              </div>
            </article>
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
