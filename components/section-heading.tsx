import { AnimatedSection } from "./animated-section"

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description: string
  id?: string
}

/** Shared animated heading block used by the landing-page sections. */
export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <AnimatedSection animation="fade-up">
        <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          {eyebrow}
        </span>
      </AnimatedSection>

      <AnimatedSection animation="blur-in" delay={100}>
        <h2 id={id} className="mt-2 mb-4 text-3xl font-bold text-foreground sm:text-4xl md:text-5xl">
          {title}
        </h2>
      </AnimatedSection>

      <AnimatedSection animation="fade-up" delay={200}>
        <p className="text-base text-muted-foreground sm:text-lg">{description}</p>
      </AnimatedSection>
    </div>
  )
}
