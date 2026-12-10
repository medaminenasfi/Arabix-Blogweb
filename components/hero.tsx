"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCountUp, usePrefersReducedMotion, useScrollAnimation } from "@/hooks/use-scroll-animation"
import { toArabicDigits } from "@/lib/format"
import { cn } from "@/lib/utils"

const heroStats = [
  { value: 130, suffix: "+", label: "مقالاً منشوراً" },
  { value: 10, suffix: "+", label: "آلاف قارئ" },
  { value: 4, suffix: "", label: "تصنيفات" },
]

const particles = [
  { left: "12%", top: "22%", size: 6, delay: 0, duration: 6 },
  { left: "28%", top: "68%", size: 4, delay: 1.2, duration: 7 },
  { left: "44%", top: "30%", size: 8, delay: 0.6, duration: 8 },
  { left: "62%", top: "75%", size: 5, delay: 2, duration: 6.5 },
  { left: "78%", top: "18%", size: 7, delay: 0.3, duration: 9 },
  { left: "88%", top: "55%", size: 4, delay: 1.6, duration: 7.5 },
]

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)
  const imageRef = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Gentle parallax on the background image while the hero is on screen.
  useEffect(() => {
    if (reduced) return
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const y = window.scrollY
        if (imageRef.current && y < window.innerHeight * 1.2) {
          imageRef.current.style.transform = `translate3d(0, ${y * 0.3}px, 0)`
        }
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [reduced])

  const reveal = (delay: number) => ({
    className: cn(
      "transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
      isLoaded ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-8 blur-sm"
    ),
    style: { transitionDelay: `${delay}ms` },
  })

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-28"
    >
      {/* Background image with parallax */}
      <div className="absolute inset-0 -z-10">
        <div ref={imageRef} className="absolute -inset-x-0 -top-[10%] h-[120%] will-change-transform">
          <Image
            src="/images/hero-blog.jpg"
            alt=""
            fill
            sizes="100vw"
            priority
            className={cn(
              "object-cover transition-transform duration-[2000ms] ease-out",
              isLoaded ? "scale-100" : "scale-110"
            )}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-l from-black/85 via-black/65 to-black/35" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent md:h-40" />
        {/* Glowing orbs */}
        <div className="absolute -top-24 -right-24 size-[28rem] rounded-full bg-primary/40 blur-3xl animate-glow" />
        <div
          className="absolute bottom-0 left-1/4 size-80 rounded-full bg-teal-400/20 blur-3xl animate-glow"
          style={{ animationDelay: "2.5s" }}
        />
      </div>

      {/* Floating particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-teal-200/40 shadow-[0_0_12px_rgba(153,246,228,0.6)] animate-float"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl">
          {/* Badge */}
          <div {...reveal(100)}>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-teal-300 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-teal-300" />
              </span>
              مرحباً بك في عالم المعرفة
            </span>
          </div>

          {/* Title: each line rises from behind a mask */}
          <h1 className="mb-6 text-[2.5rem] font-bold leading-[1.25] text-white sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="block overflow-hidden pb-2">
              <span
                className={cn(
                  "block transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isLoaded ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                )}
                style={{ transitionDelay: "250ms" }}
              >
                مدوّنة عربية
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span
                className={cn(
                  "block bg-gradient-to-l from-teal-200 via-emerald-300 to-cyan-200 bg-clip-text text-transparent animate-gradient transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isLoaded ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                )}
                style={{ transitionDelay: "420ms" }}
              >
                للمحتوى الهادف
              </span>
            </span>
          </h1>

          {/* Description */}
          <p
            {...reveal(600)}
            className={cn(reveal(600).className, "mb-8 max-w-2xl text-base leading-loose text-white/85 sm:text-lg md:text-xl")}
          >
            نقدّم لك محتوى عربياً أصيلاً في مجالات التقنية وتطوير الذات والأعمال.
            انضمّ إلى آلاف القرّاء الذين يثقون بنا.
          </p>

          {/* Actions */}
          <div {...reveal(750)} className={cn(reveal(750).className, "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4")}>
            <Button
              asChild
              size="lg"
              className="shine group h-12 gap-2 rounded-full px-7 text-base shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40"
            >
              <a href="#articles">
                استكشف المقالات
                <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1.5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group h-12 gap-2 rounded-full border-white/30 bg-white/5 px-7 text-base text-white backdrop-blur-md hover:border-white/60 hover:bg-white/15 hover:text-white"
            >
              <a href="#categories">
                <Sparkles className="size-4 transition-transform duration-500 group-hover:rotate-12" aria-hidden="true" />
                تصفّح التصنيفات
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div {...reveal(900)}>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/20 pt-8 sm:gap-8">
              {heroStats.map((stat, i) => (
                <CounterStat key={stat.label} {...stat} delay={i * 150} />
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#articles"
        aria-label="انتقل إلى المقالات"
        className={cn(
          "absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/70 transition-all duration-1000 hover:text-white md:flex",
          isLoaded ? "opacity-100" : "opacity-0"
        )}
        style={{ transitionDelay: "1200ms" }}
      >
        <span className="text-sm">اكتشف المزيد</span>
        <span className="flex h-10 w-6 justify-center rounded-full border-2 border-current pt-2">
          <span className="h-2 w-1 rounded-full bg-current animate-scroll-wheel" />
        </span>
      </a>
    </section>
  )
}

function CounterStat({
  value,
  label,
  suffix,
  delay,
}: {
  value: number
  label: string
  suffix: string
  delay: number
}) {
  const { ref, isInView } = useScrollAnimation<HTMLDivElement>({ rootMargin: "0px" })
  const count = useCountUp(value, isInView, 2000, 900 + delay)

  return (
    <div ref={ref} className="flex flex-col-reverse text-center sm:text-start">
      {/* dt precedes dd in the DOM (valid <dl>), but is shown under the number */}
      <dt className="mt-1 text-xs text-white/70 sm:text-sm">{label}</dt>
      <dd className="text-2xl font-bold tabular-nums text-white sm:text-3xl md:text-4xl">
        {toArabicDigits(count)}
        {suffix}
      </dd>
    </div>
  )
}
