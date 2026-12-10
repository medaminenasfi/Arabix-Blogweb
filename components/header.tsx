"use client"

import { useEffect, useState } from "react"
import { Menu, X, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export const navLinks = [
  { href: "#top", label: "الرئيسية" },
  { href: "#articles", label: "المقالات" },
  { href: "#categories", label: "التصنيفات" },
  { href: "#contact", label: "تواصل معنا" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState("#top")

  // Scroll state + reading progress, throttled to one update per frame.
  useEffect(() => {
    setIsLoaded(true)
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setIsScrolled(y > 40)
      setProgress(max > 0 ? Math.min(y / max, 1) : 0)
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => Boolean(el))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  // Close the mobile menu with Escape or when switching to desktop width.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false)
    const mq = window.matchMedia?.("(min-width: 768px)")
    const onMq = (e: MediaQueryListEvent) => e.matches && setIsOpen(false)
    window.addEventListener("keydown", onKey)
    mq?.addEventListener?.("change", onMq)
    return () => {
      window.removeEventListener("keydown", onKey)
      mq?.removeEventListener?.("change", onMq)
    }
  }, [isOpen])

  const solid = isScrolled || isOpen

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500",
        solid
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 shadow-sm py-2"
          : "bg-transparent py-3 md:py-5"
      )}
    >
      {/* Reading progress bar */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 h-0.5 bg-gradient-to-l from-primary to-accent transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />

      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a
            href="#top"
            className={cn(
              "group flex items-center gap-2 text-lg sm:text-xl font-bold transition-all duration-700",
              solid ? "text-primary" : "text-white",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
            )}
          >
            <span
              className={cn(
                "grid place-items-center size-9 rounded-xl transition-all duration-500 group-hover:rotate-6 group-hover:scale-110",
                solid ? "bg-primary text-primary-foreground" : "bg-white/15 text-white backdrop-blur"
              )}
            >
              <BookOpen className="size-5" aria-hidden="true" />
            </span>
            <span>مدوّنة المعرفة</span>
          </a>

          {/* Desktop navigation */}
          <nav aria-label="التنقل الرئيسي" className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link, index) => {
              const isActive = active === link.href
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative px-3 lg:px-4 py-2 rounded-full font-medium transition-all duration-500 group",
                    solid
                      ? isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                      : isActive
                        ? "text-white"
                        : "text-white/75 hover:text-white",
                    isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
                  )}
                  style={{ transitionDelay: isLoaded ? "0ms" : `${150 + index * 80}ms` }}
                >
                  {link.label}
                  {/* Underline grows from the right, matching RTL reading direction */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -bottom-0.5 right-3 left-3 lg:right-4 lg:left-4 h-0.5 rounded-full origin-right transition-transform duration-300",
                      solid ? "bg-primary" : "bg-white",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </a>
              )
            })}
          </nav>

          {/* CTA */}
          <Button
            asChild
            className={cn(
              "shine hidden md:inline-flex rounded-full px-6 transition-all duration-700",
              !solid && "bg-white text-primary hover:bg-white/90",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
            )}
            style={{ transitionDelay: isLoaded ? "0ms" : "500ms" }}
          >
            <a href="#newsletter">اشترك الآن</a>
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className={cn(
              "md:hidden grid place-items-center size-11 rounded-xl transition-colors",
              solid ? "text-foreground hover:bg-muted" : "text-white hover:bg-white/10"
            )}
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
          >
            <span className="relative size-6">
              <Menu
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 transition-all duration-300",
                  isOpen ? "opacity-0 rotate-90 scale-50" : "opacity-100 rotate-0 scale-100"
                )}
              />
              <X
                aria-hidden="true"
                className={cn(
                  "absolute inset-0 transition-all duration-300",
                  isOpen ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-50"
                )}
              />
            </span>
          </button>
        </div>

        {/* Mobile navigation */}
        <nav
          id="mobile-nav"
          aria-label="قائمة الجوال"
          inert={!isOpen}
          className={cn(
            "md:hidden grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="flex flex-col gap-1 py-4 mt-3 border-t border-border">
              {navLinks.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "py-3 px-4 rounded-xl font-medium transition-all duration-500",
                    active === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/80 hover:text-foreground hover:bg-muted",
                    isOpen ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
                  )}
                  style={{ transitionDelay: isOpen ? `${80 + index * 60}ms` : "0ms" }}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <Button asChild className="w-full mt-2 rounded-xl h-12">
                <a href="#newsletter" onClick={() => setIsOpen(false)}>
                  اشترك الآن
                </a>
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
