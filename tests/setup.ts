import "@testing-library/jest-dom/vitest"
import { afterEach, vi } from "vitest"
import { cleanup } from "@testing-library/react"

afterEach(() => cleanup())

// Every observed element is reported as visible immediately.
class MockIntersectionObserver {
  private callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
  }
  observe = (target: Element) => {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver
    )
  }
  unobserve = vi.fn()
  disconnect = vi.fn()
  takeRecords = () => []
  root = null
  rootMargin = ""
  thresholds = []
}
vi.stubGlobal("IntersectionObserver", MockIntersectionObserver)

// Reduced motion is on by default in tests so counters settle instantly.
export let prefersReducedMotion = true
export function setReducedMotion(value: boolean) {
  prefersReducedMotion = value
}
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: query.includes("reduce") ? prefersReducedMotion : false,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }),
})

window.scrollTo = vi.fn() as unknown as typeof window.scrollTo
