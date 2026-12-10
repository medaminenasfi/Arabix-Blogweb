import { describe, expect, it } from "vitest"
import { toArabicDigits } from "@/lib/format"

describe("toArabicDigits", () => {
  it("uses Arabic-Indic digits", () => {
    expect(toArabicDigits(0)).toBe("٠")
    expect(toArabicDigits(130)).toBe("١٣٠")
    expect(toArabicDigits(98)).toBe("٩٨")
  })
})
