import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider, useTheme } from "./providers";

function createMatchMediaMock(initialDark: boolean) {
  let matches = initialDark;
  const listeners = new Set<(event: MediaQueryListEvent) => void>();

  const mediaQuery = {
    get matches() {
      return matches;
    },
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addListener: vi.fn<(listener: (event: MediaQueryListEvent) => void) => void>(
      (listener) => {
        listeners.add(listener);
      },
    ),
    removeListener: vi.fn<
      (listener: (event: MediaQueryListEvent) => void) => void
    >((listener) => {
      listeners.delete(listener);
    }),
    addEventListener: vi.fn<
      (type: string, listener: (event: MediaQueryListEvent) => void) => void
    >((_type, listener) => {
      listeners.add(listener);
    }),
    removeEventListener: vi.fn<
      (type: string, listener: (event: MediaQueryListEvent) => void) => void
    >((_type, listener) => {
      listeners.delete(listener);
    }),
    dispatchEvent: vi.fn<() => boolean>(() => true),
  };

  return {
    matchMedia: vi.fn<(query: string) => MediaQueryList>(
      (query) =>
        ({
          ...mediaQuery,
          media: query,
        }) as MediaQueryList,
    ),
    setSystemDark(nextDark: boolean) {
      matches = nextDark;
      const event = {
        matches: nextDark,
        media: "(prefers-color-scheme: dark)",
      } as MediaQueryListEvent;
      for (const listener of listeners) {
        listener(event);
      }
    },
  };
}

function ThemeConsumer() {
  const { theme, preference, toggleTheme, setTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="preference">{preference}</span>
      <button type="button" onClick={toggleTheme}>
        Toggle theme
      </button>
      <button type="button" onClick={() => setTheme("system")}>
        Use system
      </button>
    </div>
  );
}

describe("ThemeProvider system theme behavior", () => {
  const originalMatchMedia = window.matchMedia;
  let themeMeta: HTMLMetaElement;

  beforeEach(() => {
    window.localStorage.clear();
    delete document.documentElement.dataset.theme;
    themeMeta = document.createElement("meta");
    themeMeta.name = "theme-color";
    themeMeta.content = "#faf9f6";
    document.head.appendChild(themeMeta);
  });

  afterEach(() => {
    themeMeta.remove();
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: originalMatchMedia,
    });
  });

  it("opens in dark mode when the system prefers dark and no preference is stored", () => {
    const mock = createMatchMediaMock(true);
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: mock.matchMedia,
    });

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(screen.getByTestId("preference")).toHaveTextContent("system");
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(themeMeta.content).toBe("#151412");
  });

  it("opens in light mode when the system prefers light and no preference is stored", () => {
    const mock = createMatchMediaMock(false);
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: mock.matchMedia,
    });

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(screen.getByTestId("preference")).toHaveTextContent("system");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(themeMeta.content).toBe("#faf9f6");
  });

  it("respects an explicit user light override even when the system prefers dark", async () => {
    const user = userEvent.setup();
    const mock = createMatchMediaMock(true);
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: mock.matchMedia,
    });

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("theme")).toHaveTextContent("dark");

    await user.click(screen.getByRole("button", { name: "Toggle theme" }));

    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(screen.getByTestId("preference")).toHaveTextContent("light");
    expect(window.localStorage.getItem("portfolio-theme")).toBe("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(themeMeta.content).toBe("#faf9f6");
  });

  it("follows live system theme changes only when no manual override is saved", async () => {
    const user = userEvent.setup();
    const mock = createMatchMediaMock(false);
    Object.defineProperty(window, "matchMedia", {
      configurable: true,
      value: mock.matchMedia,
    });

    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId("theme")).toHaveTextContent("light");

    act(() => {
      mock.setSystemDark(true);
    });
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
    expect(document.documentElement.dataset.theme).toBe("dark");

    await user.click(screen.getByRole("button", { name: "Toggle theme" }));
    expect(screen.getByTestId("theme")).toHaveTextContent("light");
    expect(screen.getByTestId("preference")).toHaveTextContent("light");

    act(() => {
      mock.setSystemDark(false);
      mock.setSystemDark(true);
    });
    expect(screen.getByTestId("theme")).toHaveTextContent("light");

    await user.click(screen.getByRole("button", { name: "Use system" }));
    expect(screen.getByTestId("preference")).toHaveTextContent("system");
    expect(screen.getByTestId("theme")).toHaveTextContent("dark");
  });
});
