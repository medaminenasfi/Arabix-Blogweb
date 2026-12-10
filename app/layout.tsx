import type React from "react"
import type { Metadata, Viewport } from "next"
import { Noto_Sans_Arabic } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
})

export const metadata: Metadata = {
  title: "مدوّنة المعرفة | محتوى عربي هادف",
  description: "مدوّنة عربية عصرية للمحتوى الهادف في مجالات التقنية وتطوير الذات والأعمال",
  openGraph: {
    title: "مدوّنة المعرفة | محتوى عربي هادف",
    description: "مدوّنة عربية عصرية للمحتوى الهادف في مجالات التقنية وتطوير الذات والأعمال",
    locale: "ar_SA",
    type: "website",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f766e",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" className={notoSansArabic.variable}>
      <body className="font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:right-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          تخطَّ إلى المحتوى
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
