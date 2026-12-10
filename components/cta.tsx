"use client"

import { ArrowLeft, BookOpen, Users, Star, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCountUp, useScrollAnimation } from "@/hooks/use-scroll-animation"
import { toArabicDigits } from "@/lib/format"
import { AnimatedSection } from "./animated-section"

const stats = [
  { icon: BookOpen, value: 130, suffix: "+", label: "مقالاً منشوراً" },
  { icon: Users, value: 10, suffix: "+", label: "آلاف قارئ" },
  { icon: Star, value: 98, suffix: "٪", label: "نسبة رضا القرّاء" },
]

/*
 * Dot positions on the orbit ring, precomputed and rounded to fixed strings.
 * Raw Math.cos/sin floats serialise differently on the server and client,
 * which caused a hydration mismatch.
 */
const orbitDots = [0, 60, 120, 180, 240, 300].map((deg) => {
  const rad = (deg * Math.PI) / 180
  return {
    key: deg,
    left: `${(50 + 50 * Math.cos(rad)).toFixed(3)}%`,
    top: `${(50 + 50 * Math.sin(rad)).toFixed(3)}%`,
  }
})

export function CTA() {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-background py-20 md:py-28">
      <div aria-hidden="true" className="absolute inset-0 opacity-60">
        <div className="absolute top-1/4 right-0 size-72 rounded-full bg-primary/10 blur-3xl animate-glow" />
        <div className="absolute bottom-1/4 left-0 size-96 rounded-full bg-accent/10 blur-3xl animate-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6">
        <AnimatedSection animation="zoom-in" duration={900}>
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-6 shadow-2xl shadow-primary/5 sm:p-10 md:p-14 lg:p-16">
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
              <div className="absolute top-0 left-0 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 animate-pulse" />
              <div className="absolute right-0 bottom-0 size-60 translate-x-1/3 translate-y-1/3 rounded-full bg-primary/5 animate-pulse" style={{ animationDelay: "1s" }} />
              <div className="absolute inset-0 bg-dots opacity-40 [mask-image:linear-gradient(to_left,black,transparent_60%)]" />
            </div>

            <div className="relative grid items-center gap-12 lg:grid-cols-2">
              <div>
                <AnimatedSection animation="fade-start">
                  <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                    <Zap className="size-4" aria-hidden="true" />
                    انضمّ إلينا اليوم
                  </div>
                </AnimatedSection>

                <AnimatedSection animation="fade-start" delay={100}>
                  <h2 id="cta-title" className="mb-6 text-3xl font-bold text-card-foreground sm:text-4xl md:text-5xl">
                    انضمّ إلى مجتمع <span className="text-gradient">المعرفة</span>
                  </h2>
                </AnimatedSection>

                <AnimatedSection animation="fade-start" delay={200}>
                  <p className="mb-8 text-base leading-loose text-muted-foreground sm:text-lg">
                    كن جزءاً من مجتمع يضمّ آلاف القرّاء العرب الشغوفين بالتعلّم والتطوّر المستمر.
                  </p>
                </AnimatedSection>

                <AnimatedSection animation="fade-start" delay={300}>
                  <dl className="mb-10 grid grid-cols-3 gap-2 sm:gap-6">
                    {stats.map((stat, index) => (
                      <StatCounter key={stat.label} stat={stat} delay={index * 200} />
                    ))}
                  </dl>
                </AnimatedSection>

                <AnimatedSection animation="fade-start" delay={400}>
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                    <Button
                      asChild
                      size="lg"
                      className="shine group h-12 gap-2 rounded-full px-7 text-base shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30"
                    >
                      <a href="#newsletter">
                        ابدأ رحلتك الآن
                        <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1.5" aria-hidden="true" />
                      </a>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-transparent px-7 text-base hover:bg-muted">
                      <a href="#articles">تصفّح المقالات</a>
                    </Button>
                  </div>
                </AnimatedSection>
              </div>

              {/* Orbit illustration */}
              <AnimatedSection animation="zoom-in" delay={200} className="hidden lg:block" duration={1000}>
                <div aria-hidden="true" className="relative mx-auto size-80 xl:size-96">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-spin-slow" />
                  <div className="absolute inset-8 rounded-full border-2 border-primary/30 animate-spin-reverse">
                    {orbitDots.map((dot) => (
                      <span
                        key={dot.key}
                        className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_10px] shadow-primary/60"
                        style={{ left: dot.left, top: dot.top }}
                      />
                    ))}
                  </div>
                  <div className="absolute inset-12 rounded-full bg-primary/10 animate-pulse" />
                  <div className="absolute inset-16 rounded-full bg-primary/20 animate-pulse" style={{ animationDelay: "0.5s" }} />
                  <div className="absolute inset-20 rounded-full bg-primary/30 animate-pulse" style={{ animationDelay: "1s" }} />

                  <div className="absolute inset-0 grid place-items-center">
                    <div className="grid size-24 place-items-center rounded-2xl bg-primary shadow-2xl shadow-primary/50 animate-float">
                      <BookOpen className="size-12 text-primary-foreground" />
                    </div>
                  </div>

                  <div className="absolute top-4 right-8 grid size-12 place-items-center rounded-xl border border-border bg-card shadow-lg animate-float" style={{ animationDelay: "0.3s" }}>
                    <Star className="size-6 text-amber-500" />
                  </div>
                  <div className="absolute bottom-8 left-4 grid size-12 place-items-center rounded-xl border border-border bg-card shadow-lg animate-float" style={{ animationDelay: "0.6s" }}>
                    <Users className="size-6 text-primary" />
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

function StatCounter({ stat, delay }: { stat: (typeof stats)[number]; delay: number }) {
  const { ref, isInView } = useScrollAnimation<HTMLDivElement>()
  const count = useCountUp(stat.value, isInView, 2000, delay)
  const Icon = stat.icon

  return (
    <div ref={ref} className="flex flex-col items-center rounded-2xl bg-muted/50 p-3 text-center sm:p-4">
      <Icon className="mb-2 size-5 text-primary" aria-hidden="true" />
      <dt className="sr-only">{stat.label}</dt>
      <dd className="text-xl font-bold tabular-nums text-card-foreground sm:text-3xl">
        {toArabicDigits(count)}
        <span className="text-base sm:text-xl">{stat.suffix}</span>
      </dd>
      <dd aria-hidden="true" className="mt-1 text-xs text-muted-foreground sm:text-sm">
        {stat.label}
      </dd>
    </div>
  )
}
