"use client"

import React from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"

export type AnimationType =
  | "fade-up"
  | "fade-down"
  | "fade-start"
  | "fade-end"
  | "zoom-in"
  | "zoom-out"
  | "flip-up"
  | "blur-in"
  | "rotate-in"

type AnimatedTag = "div" | "section" | "li" | "ul" | "span" | "header" | "footer" | "article"

interface AnimatedSectionProps {
  children: React.ReactNode
  animation?: AnimationType
  delay?: number
  duration?: number
  className?: string
  as?: AnimatedTag
}

/*
 * "start"/"end" follow the reading direction: in RTL the content enters
 * from the right ("start") or from the left ("end").
 */
const animationClasses: Record<AnimationType, { hidden: string; visible: string }> = {
  "fade-up": { hidden: "opacity-0 translate-y-10", visible: "opacity-100 translate-y-0" },
  "fade-down": { hidden: "opacity-0 -translate-y-10", visible: "opacity-100 translate-y-0" },
  "fade-start": { hidden: "opacity-0 translate-x-10", visible: "opacity-100 translate-x-0" },
  "fade-end": { hidden: "opacity-0 -translate-x-10", visible: "opacity-100 translate-x-0" },
  "zoom-in": { hidden: "opacity-0 scale-90", visible: "opacity-100 scale-100" },
  "zoom-out": { hidden: "opacity-0 scale-110", visible: "opacity-100 scale-100" },
  "flip-up": {
    hidden: "opacity-0 [transform:perspective(1000px)_rotateX(25deg)_translateY(2rem)]",
    visible: "opacity-100 [transform:perspective(1000px)_rotateX(0)_translateY(0)]",
  },
  "blur-in": { hidden: "opacity-0 blur-md scale-95", visible: "opacity-100 blur-0 scale-100" },
  "rotate-in": { hidden: "opacity-0 rotate-6 scale-90", visible: "opacity-100 rotate-0 scale-100" },
}

export function AnimatedSection({
  children,
  animation = "fade-up",
  delay = 0,
  duration = 800,
  className,
  as = "div",
}: AnimatedSectionProps) {
  const { ref, isInView } = useScrollAnimation<HTMLElement>()
  const { hidden, visible } = animationClasses[animation]

  return React.createElement(
    as,
    {
      ref,
      "data-animate": isInView ? "in" : "out",
      className: cn(
        "reveal transition-[opacity,transform,filter] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        isInView ? visible : hidden,
        className
      ),
      style: {
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      },
    },
    children
  )
}
