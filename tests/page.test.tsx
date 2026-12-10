import { describe, expect, it } from "vitest"
import { render, screen, within } from "@testing-library/react"
import HomePage from "@/app/page"
import { categories } from "@/components/categories"
import { articles } from "@/components/latest-articles"

describe("Home page", () => {
  it("renders every section with the ids used by the navigation", () => {
    const { container } = render(<HomePage />)
    for (const id of ["top", "articles", "categories", "newsletter", "contact"]) {
      expect(container.querySelector(`#${id}`), `#${id}`).not.toBeNull()
    }
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
  })

  it("renders all articles and categories", () => {
    render(<HomePage />)
    for (const a of articles) expect(screen.getByRole("heading", { name: a.title })).toBeInTheDocument()
    for (const c of categories) expect(screen.getAllByRole("heading", { name: c.title }).length).toBeGreaterThan(0)
  })

  it("animates counters to their final Arabic-Indic values", async () => {
    render(<HomePage />)
    const hero = document.getElementById("top")!
    expect(await within(hero).findByText("١٣٠+")).toBeInTheDocument()
    expect(within(hero).getByText("١٠+")).toBeInTheDocument()
    expect(await screen.findByText("٩٨")).toBeInTheDocument()
  })

  it("marks scroll-reveal blocks as visible once in view", () => {
    const { container } = render(<HomePage />)
    const blocks = container.querySelectorAll("[data-animate]")
    expect(blocks.length).toBeGreaterThan(5)
    blocks.forEach((b) => expect(b).toHaveAttribute("data-animate", "in"))
  })
})

describe("Arabic copy", () => {
  it("uses correct numeral agreement for category counts (accusative after 11–99)", () => {
    for (const c of categories) expect(c.count).toMatch(/^[٠-٩]+ مقالاً$/)
  })

  it("uses Arabic-Indic digits in article metadata", () => {
    for (const a of articles) {
      expect(a.date).not.toMatch(/[0-9]/)
      expect(a.readTime).not.toMatch(/[0-9]/)
    }
  })

  it("contains no Latin digits in visible Arabic body copy (except contact details)", () => {
    const { container } = render(<HomePage />)
    const clone = container.cloneNode(true) as HTMLElement
    clone.querySelectorAll("bdi, time").forEach((n) => n.remove())
    expect(clone.textContent).not.toMatch(/[0-9]/)
  })
})

describe("Footer credit", () => {
  it("shows the author credit left-to-right, linking to the portfolio in a new tab", () => {
    render(<HomePage />)
    const credit = screen.getByText("MA.dev").closest("a")!
    expect(credit).toHaveTextContent(/Designed & built by\s*MA\.dev/)
    expect(credit).toHaveAttribute("dir", "ltr")
    expect(credit).toHaveAttribute("href", "https://mohamedamine-dev.onrender.com")
    expect(credit).toHaveAttribute("target", "_blank")
    expect(credit).toHaveAttribute("rel", "noopener noreferrer")
  })
})
