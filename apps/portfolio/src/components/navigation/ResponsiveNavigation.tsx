import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Link } from "react-router-dom";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "../../app/providers";
import { profile } from "../../content/profile";
import { cn } from "../../lib/cn";
import { Container } from "../ui/Container";
import { NavigationLink } from "./NavigationLink";
import { blogLive } from "../../content/articles";
import { useViewTransition } from "../../hooks/useViewTransition";

const primaryLinks = [
  { label: "About", to: "/about" },
  { label: "Experience", to: "/experience" },
  { label: "Projects", to: "/projects" },
  ...(blogLive ? [{ label: "Writing", to: "/blog" }] : []),
];

function ThemeButton() {
  const { theme, preference, toggleTheme } = useTheme();
  const { startTransition } = useViewTransition();
  const Icon = theme === "light" ? Moon : Sun;
  const nextTheme = theme === "light" ? "dark" : "light";
  const label = `Switch to ${nextTheme} mode`;
  const title =
    preference === "system"
      ? `Following system theme (${theme}) — click to switch to ${nextTheme}`
      : label;

  const handleThemeToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = event;

    startTransition(
      () => {
        toggleTheme();
      },
      { x: clientX, y: clientY },
    );
  };

  return (
    <button
      type="button"
      onClick={handleThemeToggle}
      aria-label={label}
      title={title}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-all duration-300 hover:scale-105 hover:text-ink active:scale-95"
    >
      <Icon
        aria-hidden="true"
        size={17}
        className="transition-transform duration-300"
      />
    </button>
  );
}

function HeaderContents() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2"
        href="#main-content"
      >
        Skip to content
      </a>
      <header className="ms-fade-down sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur-xl">
        <Container className="flex h-[4.5rem] items-center justify-between gap-4">
          <Link
            aria-label={`${profile.brand}, home`}
            className="group inline-flex items-baseline gap-1"
            to="/"
          >
            <span className="font-display text-[1.45rem] font-semibold tracking-tight">
              ashish
            </span>
            <span className="text-xl font-semibold text-accent">.</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <NavigationLink end to="/">
              Home
            </NavigationLink>
            {primaryLinks.map((item) => (
              <NavigationLink key={item.to} end={false} to={item.to}>
                {item.label}
              </NavigationLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeButton />
            <Link
              aria-label="Available for work — contact"
              className="hidden min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-surface-soft sm:inline-flex"
              to="/contact"
            >
              <span
                aria-hidden="true"
                className="relative flex h-2 w-2 items-center justify-center"
              >
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>Available for work</span>
            </Link>
            <button
              type="button"
              aria-label={
                isOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((open) => !open)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink lg:hidden"
            >
              {isOpen ? (
                <X aria-hidden="true" size={18} />
              ) : (
                <Menu aria-hidden="true" size={18} />
              )}
            </button>
          </div>
        </Container>

        <div
          id="mobile-navigation"
          className={cn(
            "absolute inset-x-0 top-full border-b border-line bg-page px-4 pb-4 pt-2 shadow-card lg:hidden",
            !isOpen && "hidden",
          )}
          hidden={!isOpen}
        >
          <nav
            aria-label="Mobile navigation"
            className="page-container flex flex-col gap-1"
          >
            <NavigationLink compact onClick={closeMenu} to="/">
              Home
            </NavigationLink>
            {primaryLinks.map((item) => (
              <NavigationLink
                compact
                key={item.to}
                onClick={closeMenu}
                to={item.to}
              >
                {item.label}
              </NavigationLink>
            ))}
            <NavigationLink compact onClick={closeMenu} to="/resume">
              Resume
            </NavigationLink>
            <NavigationLink compact onClick={closeMenu} to="/contact">
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-600"
                />
                Available for work
              </span>
            </NavigationLink>
          </nav>
        </div>
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent/75"
          style={{ scaleX }}
        />
      </header>
    </>
  );
}

export function ResponsiveNavigation() {
  return <HeaderContents />;
}
