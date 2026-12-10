"use client"

import { ArrowLeft } from "lucide-react"
import { ArticleCard } from "@/components/article-card"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "./animated-section"
import { SectionHeading } from "./section-heading"

export const articles = [
  {
    title: "كيف تبني مستقبلك في عالم التقنية المتغيّر",
    excerpt: "اكتشف أهمّ المهارات التقنية المطلوبة في سوق العمل، وكيف تطوّرها خطوةً بخطوة.",
    image: "/images/article-tech.jpg",
    category: "تقنية",
    date: "٢٠ يناير ٢٠٢٦",
    dateTime: "2026-01-20",
    readTime: "٥ دقائق قراءة",
    slug: "build-tech-future",
  },
  {
    title: "أسرار النجاح: عادات يومية تغيّر حياتك",
    excerpt: "تعرّف على العادات الصباحية التي يتّبعها أنجح روّاد الأعمال حول العالم.",
    image: "/images/article-growth.jpg",
    category: "تطوير الذات",
    date: "١٨ يناير ٢٠٢٦",
    dateTime: "2026-01-18",
    readTime: "٧ دقائق قراءة",
    slug: "success-habits",
  },
  {
    title: "دليلك الشامل لبدء مشروعك الخاص",
    excerpt: "من الفكرة إلى التنفيذ: كلّ ما تحتاج إلى معرفته لإطلاق مشروعك التجاري بنجاح.",
    image: "/images/article-business.jpg",
    category: "أعمال",
    date: "١٥ يناير ٢٠٢٦",
    dateTime: "2026-01-15",
    readTime: "١٠ دقائق قراءة",
    slug: "start-business-guide",
  },
]

export function LatestArticles() {
  return (
    <section
      id="articles"
      aria-labelledby="articles-title"
      className="relative overflow-hidden bg-background py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-0 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl animate-glow"
      />

      <div className="container relative mx-auto px-4 sm:px-6">
        <SectionHeading
          id="articles-title"
          eyebrow="استكشف أحدث المقالات"
          title="أحدث المقالات"
          description="مجموعة مختارة من أفضل المقالات في مجالات التقنية وتطوير الذات والأعمال"
        />

        <div className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {articles.map((article, index) => (
            <ArticleCard key={article.slug} {...article} index={index} />
          ))}
        </div>

        <AnimatedSection animation="fade-up" delay={300} className="text-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="group h-12 gap-2 rounded-full bg-transparent px-8 transition-all duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            <a href="/articles">
              عرض جميع المقالات
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1.5" aria-hidden="true" />
            </a>
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
