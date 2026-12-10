/**
 * Site-wide settings used by metadata, sitemap, robots and the manifest.
 * Change `url` here if you deploy under a different domain.
 */
export const siteConfig = {
  name: "مدوّنة المعرفة",
  shortName: "المعرفة",
  title: "مدوّنة المعرفة | محتوى عربي هادف",
  description:
    "مدوّنة عربية عصرية تقدّم محتوى هادفاً في مجالات التقنية وتطوير الذات والأعمال، بمقالات مختارة ونشرة بريدية أسبوعية.",
  url: "https://almarifa-blog.onrender.com",
  ogImage: "/images/hero-blog.jpg",
  locale: "ar_SA",
  themeColor: "#0f766e",
  keywords: [
    "مدونة عربية",
    "مدوّنة المعرفة",
    "محتوى عربي",
    "تقنية",
    "تطوير الذات",
    "ريادة الأعمال",
    "مقالات عربية",
    "Arabic blog",
  ],
  author: {
    name: "MA.dev",
    url: "https://mohamedamine-dev.onrender.com",
  },
} as const
