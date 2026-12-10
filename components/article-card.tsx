"use client"

import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

export interface ArticleCardProps {
  title: string
  excerpt: string
  image: string
  category: string
  date: string
  dateTime: string
  readTime: string
  slug: string
  index?: number
}

export function ArticleCard({
  title,
  excerpt,
  image,
  category,
  date,
  dateTime,
  readTime,
  slug,
  index = 0,
}: ArticleCardProps) {
  const { ref, isInView } = useScrollAnimation<HTMLElement>()

  return (
    <article
      ref={ref}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card",
        "transition-[opacity,transform,box-shadow,border-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "hover:-translate-y-2 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10",
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
      )}
      style={{ transitionDelay: isInView ? `${index * 120}ms` : "0ms" }}
    >
      <Link
        href={`/articles/${slug}`}
        prefetch={false}
        className="flex h-full flex-col focus-visible:outline-offset-[-2px]"
        aria-label={`اقرأ مقال: ${title}`}
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={image || "/placeholder.svg"}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

          <div className="absolute top-4 right-4 transition-transform duration-500 group-hover:scale-105">
            <Badge className="rounded-full bg-primary/90 px-3 py-1 text-primary-foreground shadow-lg backdrop-blur">
              {category}
            </Badge>
          </div>

          {/* "Read" pill rises on hover (pointer devices only) */}
          <div className="pointer-events-none absolute inset-0 hidden items-center justify-center [@media(hover:hover)]:flex">
            <span className="flex translate-y-6 items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 font-medium text-primary opacity-0 shadow-xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
              اقرأ المقال
              <ArrowLeft className="size-4" aria-hidden="true" />
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="mb-3 line-clamp-2 text-lg font-bold text-card-foreground transition-colors duration-300 group-hover:text-primary sm:text-xl">
            {title}
          </h3>

          <p className="mb-5 line-clamp-2 leading-relaxed text-muted-foreground">{excerpt}</p>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm text-muted-foreground">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="flex items-center gap-1.5">
                <Calendar className="size-4" aria-hidden="true" />
                <time dateTime={dateTime}>{date}</time>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden="true" />
                {readTime}
              </span>
            </div>

            <span className="flex items-center gap-1 font-medium text-primary transition-all duration-300 [@media(hover:hover)]:translate-x-3 [@media(hover:hover)]:opacity-0 group-hover:translate-x-0 group-hover:opacity-100">
              المزيد
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
