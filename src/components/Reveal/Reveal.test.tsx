import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render } from "@testing-library/react";
import Reveal from "./index";

class MockIntersectionObserver implements IntersectionObserver {
  static instances: MockIntersectionObserver[] = [];

  readonly root: Element | Document | null;
  readonly rootMargin: string;
  readonly scrollMargin: string;
  readonly thresholds: ReadonlyArray<number>;
  private target: Element | null = null;
  private readonly callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback, options?: IntersectionObserverInit) {
    this.callback = callback;
    this.root = options?.root ?? null;
    this.rootMargin = options?.rootMargin ?? "0px";
    this.scrollMargin = options?.scrollMargin ?? "0px";
    const threshold = options?.threshold ?? 0;
    this.thresholds = Array.isArray(threshold) ? threshold : [threshold];
    MockIntersectionObserver.instances.push(this);
  }

  observe(target: Element) {
    this.target = target;
  }

  unobserve() {}

  disconnect() {}

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }

  trigger(isIntersecting: boolean) {
    if (!this.target) {
      throw new Error("No observed element is available");
    }

    const rect = new DOMRect(0, 0, 100, 100);
    const entry: IntersectionObserverEntry = {
      boundingClientRect: rect,
      intersectionRatio: isIntersecting ? 1 : 0,
      intersectionRect: isIntersecting ? rect : new DOMRect(),
      isIntersecting,
      rootBounds: null,
      target: this.target,
      time: 0,
    };

    this.callback([entry], this);
  }
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  MockIntersectionObserver.instances = [];
});

describe("Reveal", () => {
  it("shows on entry and hides on exit so it can animate again", () => {
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
    const { container } = render(<Reveal><p>Reveal content</p></Reveal>);
    const element = container.querySelector(".reveal");
    const observer = MockIntersectionObserver.instances[0];

    if (!element || !observer) {
      throw new Error("Reveal observer was not initialized");
    }

    expect(element.classList.contains("is-visible")).toBe(false);
    act(() => observer.trigger(true));
    expect(element.classList.contains("is-visible")).toBe(true);

    act(() => observer.trigger(false));
    expect(element.classList.contains("is-visible")).toBe(false);

    act(() => observer.trigger(true));
    expect(element.classList.contains("is-visible")).toBe(true);
  });
});
