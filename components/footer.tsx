"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Twitter, Instagram, Linkedin, Youtube, Heart, ArrowUp, Mail, Phone, MapPin, BookOpen } from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatedSection } from "./animated-section"

const footerLinks = {
  quickLinks: [
    { href: "#top", label: "الرئيسية" },
    { href: "#articles", label: "المقالات" },
    { href: "#categories", label: "التصنيفات" },
    { href: "#newsletter", label: "النشرة البريدية" },
  ],
  categories: [
    { href: "/category/tech", label: "تقنية" },
    { href: "/category/self-development", label: "تطوير الذات" },
    { href: "/category/business", label: "أعمال" },
    { href: "/category/inspiration", label: "إلهام" },
  ],
  social: [
    { href: "#", icon: Twitter, label: "إكس (تويتر)" },
    { href: "#", icon: Instagram, label: "إنستغرام" },
    { href: "#", icon: Linkedin, label: "لينكدإن" },
    { href: "#", icon: Youtube, label: "يوتيوب" },
  ],
}

const RING_RADIUS = 22
const RING_LENGTH = 2 * Math.PI * RING_RADIUS

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setShowScrollTop(y > 500)
      setProgress(max > 0 ? Math.min(y / max, 1) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
    }
  }, [])

  const linkClass =
    "inline-flex items-center gap-2 text-background/70 transition-all duration-300 hover:-translate-x-1 hover:text-background"

  return (
    <footer id="contact" className="relative overflow-hidden bg-foreground pt-16 pb-8 text-background md:pt-20">
      <div aria-hidden="true" className="absolute top-0 left-1/4 size-96 -translate-y-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div aria-hidden="true" className="absolute right-1/4 bottom-0 size-72 translate-y-1/2 rounded-full bg-accent/15 blur-3xl" />

      <div className="container relative mx-auto px-4 sm:px-6">
        <div className="mb-12 grid gap-10 sm:grid-cols-2 lg:mb-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-12">
          {/* Brand */}
          <AnimatedSection animation="fade-up">
            <Link href="/" className="mb-4 flex items-center gap-2 text-2xl font-bold text-background sm:text-3xl">
              <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground">
                <BookOpen className="size-5" aria-hidden="true" />
              </span>
              مدوّنة المعرفة
            </Link>
            <p className="mb-6 leading-relaxed text-background/70">
              مدوّنة عربية عصرية للمحتوى الهادف في مجالات التقنية وتطوير الذات والأعمال.
            </p>
            <ul className="flex gap-3">
              {footerLinks.social.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    className="grid size-11 place-items-center rounded-xl bg-background/10 transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:shadow-lg hover:shadow-primary/30"
                  >
                    <social.icon className="size-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          {/* Quick links */}
          <AnimatedSection animation="fade-up" delay={100}>
            <nav aria-labelledby="footer-quick">
              <h3 id="footer-quick" className="mb-5 text-lg font-bold text-background">
                روابط سريعة
              </h3>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={linkClass}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </AnimatedSection>

          {/* Categories */}
          <AnimatedSection animation="fade-up" delay={200}>
            <nav aria-labelledby="footer-categories">
              <h3 id="footer-categories" className="mb-5 text-lg font-bold text-background">
                التصنيفات
              </h3>
              <ul className="space-y-3">
                {footerLinks.categories.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} prefetch={false} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </AnimatedSection>

          {/* Contact */}
          <AnimatedSection animation="fade-up" delay={300}>
            <h3 className="mb-5 text-lg font-bold text-background">تواصل معنا</h3>
            <address className="space-y-3 not-italic text-background/70">
              <a href="mailto:info@knowledge-blog.com" className="flex items-center gap-3 transition-colors hover:text-background">
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <bdi dir="ltr" className="break-all">info@knowledge-blog.com</bdi>
              </a>
              <a href="tel:+966500000000" className="flex items-center gap-3 transition-colors hover:text-background">
                <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <bdi dir="ltr">+966 50 000 0000</bdi>
              </a>
              <p className="flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
                الرياض، المملكة العربية السعودية
              </p>
            </address>
          </AnimatedSection>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 border-t border-background/10 pt-8 text-center text-sm text-background/60 md:flex-row md:justify-between md:text-start">
          <p>جميع الحقوق محفوظة © ٢٠٢٦ مدوّنة المعرفة</p>
          <p className="flex items-center gap-1.5">
            صُنع بـ
            <Heart className="size-4 fill-red-400 text-red-400 animate-pulse" aria-label="حبّ" />
            في المملكة العربية السعودية
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" prefetch={false} className="transition-colors hover:text-background">
              سياسة الخصوصية
            </Link>
            <Link href="/terms" prefetch={false} className="transition-colors hover:text-background">
              الشروط والأحكام
            </Link>
          </div>
        </div>

        {/* Author credit (English, so it is isolated as LTR inside the RTL page) */}
        <div className="mt-6 flex justify-center">
          <a
            href="https://mohamedamine-dev.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            aria-label="Designed & built by MA.dev (opens in a new tab)"
            className="group inline-flex items-center gap-2 rounded-full border border-background/10 bg-background/5 px-4 py-1.5 text-xs text-background/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-background/10 hover:text-background/80 sm:text-sm"
          >
            <span>Designed &amp; built by</span>
            <span className="font-bold tracking-wide text-gradient transition-transform duration-300 group-hover:scale-110">
              MA.dev
            </span>
          </a>
        </div>
      </div>

      {/* Back-to-top button with scroll progress ring */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="العودة إلى الأعلى"
        className={cn(
          "fixed bottom-5 left-5 z-40 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-500 hover:scale-110 sm:bottom-8 sm:left-8",
          showScrollTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-8 opacity-0"
        )}
      >
        <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
          <circle cx="24" cy="24" r={RING_RADIUS} fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
          <circle
            cx="24"
            cy="24"
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_LENGTH}
            strokeDashoffset={RING_LENGTH * (1 - progress)}
          />
        </svg>
        <ArrowUp className="size-5" aria-hidden="true" />
      </button>
    </footer>
  )
}
