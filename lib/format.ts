const arabicNumberFormat = new Intl.NumberFormat("ar-EG", { useGrouping: true })

/** Formats a number with Arabic-Indic digits, e.g. 130 -> "١٣٠". */
export function toArabicDigits(value: number): string {
  return arabicNumberFormat.format(value)
}
