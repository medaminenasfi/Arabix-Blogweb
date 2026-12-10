import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Newsletter } from "@/components/newsletter"

describe("Newsletter", () => {
  it("shows an Arabic validation error for an invalid email", async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.type(screen.getByLabelText("البريد الإلكتروني"), "not-an-email")
    await user.click(screen.getByRole("button", { name: /اشترك الآن/ }))
    expect(screen.getByRole("alert")).toHaveTextContent("يُرجى إدخال بريد إلكتروني صحيح")
    expect(screen.getByLabelText("البريد الإلكتروني")).toHaveAttribute("aria-invalid", "true")
  })

  it("subscribes with a valid email and shows the success message", async () => {
    const user = userEvent.setup()
    render(<Newsletter />)
    await user.type(screen.getByLabelText("البريد الإلكتروني"), "reader@example.com")
    await user.click(screen.getByRole("button", { name: /اشترك الآن/ }))
    expect(screen.getByRole("button", { name: /جارٍ الاشتراك/ })).toBeDisabled()
    expect(await screen.findByText("شكراً لاشتراكك!", {}, { timeout: 3000 })).toBeInTheDocument()
  })
})
