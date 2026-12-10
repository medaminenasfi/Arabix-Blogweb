"use client"

import Link from "next/link"
import type React from "react"
import { Code, TrendingUp, Briefcase, Lightbulb, ArrowLeft, type LucideIcon } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { SectionHeading } from "./section-heading"

interface Category {
  icon: LucideIcon
  title: string
  slug: string
  description: string
  count: string
  iconClass: string
  glow: string
}

export const categories: Category[] = [
  {
    icon: Code,
    title: "تقنية",
    slug: "tech",
    description: "أحدث الأخبار والمقالات في عالم البرمجة والتطوير",
    count: "٤٢ مقالاً",
    iconClass: "bg-teal-500/15 text-teal-700",
    glow: "rgba(20,184,166,0.18)",
  },
  {
    icon: TrendingUp,
    title: "تطوير الذات",
    slug: "self-development",
    description: "نصائح وإرشادات لتحسين حياتك الشخصية والمهنية",
    count: "٣٨ مقالاً",
    iconClass: "bg-emerald-500/15 text-emerald-700",
    glow: "rgba(16,185,129,0.18)",
  },
  {
    icon: Briefcase,
    title: "أعمال",
    slug: "business",
    description: "استراتيجيات ريادة الأعمال والتسويق الرقمي",
    count: "٢٩ مقالاً",
    iconClass: "bg-sky-500/15 text-sky-700",
    glow: "rgba(14,165,233,0.18)",
  },
  {
    icon: Lightbulb,
    title: "إلهام",
    slug: "inspiration",
    description: "قصص نجاح مُلهمة وتجارب حقيقية من روّاد الأعمال",
    count: "٢١ مقالاً",
    iconClass: "bg-amber-500/15 text-amber-700",
    glow: "rgba(245,158,11,0.18)",
  },
]

export function Categories() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-title"
      className="relative overflow-hidden bg-gradient-to-b from-secondary/60 to-background py-20 md:py-28"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-dots opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div aria-hidden="true" className="absolute top-0 right-0 size-96 translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 size-96 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />

      <div className="container relative mx-auto px-4 sm:px-6">
        <SectionHeading
          id="categories-title"
          eyebrow="اختر ما يناسبك"
          title="التصنيفات"
          description="تصفّح المقالات حسب اهتماماتك، واكتشف محتوى مخصّصاً لك"
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function CategoryCard({ category, index }: { category: Category; index: number }) {
  const { ref, isInView } = useScrollAnimation<HTMLLIElement>()
  const Icon = category.icon

  // Spotlight that follows the pointer (CSS variables, no re-render).
  const onPointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--x", `${e.clientX - rect.left}px`)
    e.currentTarget.style.setProperty("--y", `${e.clientY - rect.top}px`)
  }

  return (
    <li
      ref={ref}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      )}
      style={{ transitionDelay: isInView ? `${index * 100}ms` : "0ms" }}
    >
      <Link
        href={`/category/${category.slug}`}
        prefetch={false}
        onPointerMove={onPointerMove}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/10 sm:p-8"
        style={{ "--glow": category.glow } as React.CSSProperties}
      >
        {/* Pointer spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), var(--glow), transparent 70%)",
          }}
        />

        <span className="relative flex flex-1 flex-col">
          <span
            className={cn(
              "mb-6 grid size-14 place-items-center rounded-2xl transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110 sm:size-16",
              category.iconClass
            )}
          >
            <Icon className="size-7 sm:size-8" aria-hidden="true" />
          </span>

          <h3 className="mb-3 text-xl font-bold text-card-foreground transition-colors duration-300 group-hover:text-primary">
            {category.title}
          </h3>

          <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{category.description}</p>

          <span className="mt-auto flex items-center justify-between">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
              {category.count}
            </span>
            <span className="flex items-center gap-1 text-sm font-medium text-primary transition-all duration-300 [@media(hover:hover)]:translate-x-3 [@media(hover:hover)]:opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
              استكشف
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
            </span>
          </span>
        </span>

        <span
          aria-hidden="true"
          className="absolute -bottom-10 -left-10 size-28 rounded-full bg-primary/5 transition-all duration-700 group-hover:scale-150 group-hover:bg-primary/10"
        />
      </Link>
    </li>
  )
}
