"use client"

import type React from "react"
import { useState } from "react"
import { Mail, CheckCircle2, Sparkles, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { AnimatedSection } from "./animated-section"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const bubbles = [
  { size: 60, left: "6%", top: "15%", delay: 0, duration: 7 },
  { size: 110, left: "18%", top: "65%", delay: 0.8, duration: 9 },
  { size: 40, left: "34%", top: "10%", delay: 1.6, duration: 6 },
  { size: 80, left: "70%", top: "70%", delay: 0.4, duration: 8 },
  { size: 140, left: "82%", top: "8%", delay: 1.2, duration: 10 },
  { size: 50, left: "55%", top: "40%", delay: 2, duration: 7.5 },
]

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [error, setError] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const value = email.trim()

    if (!EMAIL_PATTERN.test(value)) {
      setError("يُرجى إدخال بريد إلكتروني صحيح")
      return
    }

    setError("")
    setIsLoading(true)
    // Simulated API call – replace with a real subscription endpoint.
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubscribed(true)
    setEmail("")
    setIsLoading(false)
  }

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-title"
      className="relative isolate overflow-hidden bg-primary py-20 text-primary-foreground md:py-28"
    >
      {/* Animated background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-teal-700 to-emerald-800 animate-gradient" />
        {bubbles.map((b, i) => (
          <span
            key={i}
            className="absolute rounded-full border border-white/10 bg-white/5 animate-float"
            style={{
              width: b.size,
              height: b.size,
              left: b.left,
              top: b.top,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.duration}s`,
            }}
          />
        ))}
        <div className="absolute top-0 left-1/4 size-96 rounded-full bg-white/10 blur-3xl animate-glow" />
        <div className="absolute bottom-0 right-1/4 size-96 rounded-full bg-emerald-300/10 blur-3xl animate-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <AnimatedSection animation="rotate-in">
            <div className="relative mx-auto mb-8 size-20">
              <div className="absolute inset-0 rounded-2xl bg-white/20 animate-ping" style={{ animationDuration: "2.5s" }} />
              <div className="relative grid size-20 place-items-center rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md">
                <Mail className="size-10" aria-hidden="true" />
              </div>
              <Sparkles className="absolute -top-2 -right-2 size-6 text-amber-200 animate-pulse" aria-hidden="true" />
            </div>
          </AnimatedSection>

          <AnimatedSection animation="blur-in" delay={100}>
            <h2 id="newsletter-title" className="mb-4 text-3xl font-bold sm:text-4xl md:text-5xl">
              اشترك في النشرة البريدية
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="mx-auto mb-10 max-w-xl text-base text-white/85 sm:text-lg">
              احصل على أحدث المقالات والنصائح مباشرةً في بريدك الإلكتروني، مرّةً واحدة أسبوعياً.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={300}>
            <div aria-live="polite">
              {!isSubscribed ? (
                <form onSubmit={handleSubmit} noValidate className="mx-auto max-w-lg">
                  <div className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/10 p-2 backdrop-blur-md sm:flex-row">
                    <div className="group relative flex-1">
                      <label htmlFor="newsletter-email" className="sr-only">
                        البريد الإلكتروني
                      </label>
                      <Input
                        id="newsletter-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="أدخل بريدك الإلكتروني"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value)
                          if (error) setError("")
                        }}
                        aria-invalid={Boolean(error)}
                        aria-describedby={error ? "newsletter-error" : undefined}
                        className="h-12 border-0 bg-transparent pr-11 text-base text-white shadow-none placeholder:text-white/60 focus-visible:ring-2 focus-visible:ring-white/40 md:text-base"
                      />
                      <Mail
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3.5 top-1/2 size-5 -translate-y-1/2 text-white/60 transition-colors group-focus-within:text-white"
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isLoading}
                      className="shine group h-12 rounded-xl bg-white px-7 text-base font-semibold text-primary hover:bg-white/90"
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                          جارٍ الاشتراك…
                        </>
                      ) : (
                        <>
                          اشترك الآن
                          <Send
                            aria-hidden="true"
                            className="size-4 -scale-x-100 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                          />
                        </>
                      )}
                    </Button>
                  </div>
                  <p
                    id="newsletter-error"
                    role="alert"
                    className={cn(
                      "mt-3 text-sm font-medium text-amber-200 transition-all duration-300",
                      error ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
                    )}
                  >
                    {error || " "}
                  </p>
                </form>
              ) : (
                <div className="flex flex-col items-center gap-3 animate-in fade-in zoom-in-95 duration-700">
                  <div className="grid size-16 place-items-center rounded-full bg-white/20">
                    <CheckCircle2 className="size-8 animate-in zoom-in spin-in-12 duration-700" aria-hidden="true" />
                  </div>
                  <p className="text-xl font-semibold">شكراً لاشتراكك!</p>
                  <p className="text-white/85">ستصلك أحدث مقالاتنا قريباً.</p>
                </div>
              )}
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/75">
              {["دون إزعاج", "إلغاء الاشتراك في أي وقت", "نحترم خصوصيتك"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
