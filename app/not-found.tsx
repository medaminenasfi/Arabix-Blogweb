import Link from "next/link"
import { ArrowLeft, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="relative grid min-h-[100svh] place-items-center overflow-hidden bg-background px-4 py-16 text-center">
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div aria-hidden="true" className="absolute top-1/3 left-1/2 size-96 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl animate-glow" />

      <div className="relative max-w-lg animate-in fade-in slide-in-from-bottom-6 duration-700">
        <div className="mx-auto mb-8 grid size-20 place-items-center rounded-3xl bg-primary text-primary-foreground shadow-2xl shadow-primary/40 animate-float">
          <BookOpen className="size-10" aria-hidden="true" />
        </div>
        <p className="text-gradient mb-2 text-7xl font-bold sm:text-8xl">٤٠٤</p>
        <h1 className="mb-4 text-2xl font-bold text-foreground sm:text-3xl">هذه الصفحة غير متوفّرة بعد</h1>
        <p className="mb-8 text-muted-foreground">
          ربما نُقلت الصفحة أو أنها ما زالت قيد الإعداد. عُد إلى الصفحة الرئيسية لمتابعة القراءة.
        </p>
        <Button asChild size="lg" className="shine group h-12 gap-2 rounded-full px-7">
          <Link href="/">
            العودة إلى الرئيسية
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1.5" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </main>
  )
}
