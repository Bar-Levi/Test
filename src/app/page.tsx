import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Sidebar } from "@/components/Sidebar"

export default function Home() {
  const images = [
    PlaceHolderImages.find(img => img.id === "books"),
    PlaceHolderImages.find(img => img.id === "team"),
    PlaceHolderImages.find(img => img.id === "gavel"),
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content Area */}
        <div className="flex-1 space-y-12">
          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {images.map((img, idx) => (
              <div key={idx} className="relative aspect-[4/3] rounded-sm overflow-hidden group shadow-md">
                <Image
                  src={img?.imageUrl || `https://picsum.photos/seed/${idx}/600/400`}
                  alt={img?.description || "Law office visual"}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  data-ai-hint={img?.imageHint || "legal"}
                />
                {(idx === 0 || idx === 2) && (
                   <div className="absolute inset-y-0 flex items-center px-4 w-full pointer-events-none">
                      <div className="w-8 h-8 bg-white/20 border border-white/40 flex items-center justify-center">
                        {/* Placeholder for carousel icon mentioned in SRS */}
                        <div className="w-4 h-4 bg-white/60" />
                      </div>
                   </div>
                )}
              </div>
            ))}
          </div>

          {/* Intro Text Block */}
          <article className="space-y-6 text-lg leading-relaxed text-slate-700 bg-white p-8 rounded-lg shadow-sm border border-slate-100">
            <p>
              משרדנו מתמחה בתחום דיני העבודה על כל רבדיו, לרבות ייצוג עובדים ומעסיקים בבתי הדין לעבודה בכל רחבי הארץ. המשרד מעניק ליווי משפטי צמוד ומקצועי בכל הקשור לזכויות עובדים, הלנת שכר, פנסיה, ביטוח לאומי, הודעה מוקדמת, ופיצויי פיטורין.
            </p>
            <p>
              משרדנו הינו משרד בעל ניסיון עשיר בליטיגציה (ייצוג בבתי משפט) ומתמחה בניהול תיקים מורכבים בערכאות השונות. אנו מאמינים כי המפתח להצלחה טמון בשילוב שבין ידע משפטי מעמיק, יחס אישי לכל לקוח וחתירה בלתי מתפשרת להשגת התוצאה הטובה ביותר עבורו.
            </p>
            <p>
              המשרד מנוהל על ידי עו"ד יוסי בן חמו, המביא עמו ניסיון מקצועי רב, אמינות ויושרה. אנו מחויבים להעניק ללקוחותינו את השירות הטוב ביותר, תוך דגש על זמינות, יעילות ושקיפות מלאה לאורך כל התהליך המשפטי.
            </p>
            <div className="pt-4">
              <Link href="/about" className="text-accent font-bold hover:underline flex items-center gap-1">
                לפרופיל המלא לחצו כאן
              </Link>
            </div>
          </article>
        </div>

        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>
      </div>
    </div>
  )
}