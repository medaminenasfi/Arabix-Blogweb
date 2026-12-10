import { describe, expect, it } from "vitest"
import { fireEvent, render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Header } from "@/components/header"

describe("Header", () => {
  it("renders the brand and all navigation links as in-page anchors", () => {
    render(<Header />)
    expect(screen.getAllByText("مدوّنة المعرفة")[0]).toBeInTheDocument()
    const nav = screen.getByRole("navigation", { name: "التنقل الرئيسي" })
    const links = within(nav).getAllByRole("link")
    expect(links.map((l) => l.textContent)).toEqual(["الرئيسية", "المقالات", "التصنيفات", "تواصل معنا"])
    links.forEach((l) => expect(l.getAttribute("href")).toMatch(/^#/))
  })

  it("opens and closes the mobile menu, including with Escape", async () => {
    const user = userEvent.setup()
    render(<Header />)
    const toggle = screen.getByRole("button", { name: "فتح القائمة" })
    expect(toggle).toHaveAttribute("aria-expanded", "false")

    await user.click(toggle)
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    expect(toggle).toHaveAccessibleName("إغلاق القائمة")

    fireEvent.keyDown(window, { key: "Escape" })
    expect(toggle).toHaveAttribute("aria-expanded", "false")
  })
})
