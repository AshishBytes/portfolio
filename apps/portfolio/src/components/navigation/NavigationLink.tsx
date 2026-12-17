import { motion } from "motion/react";
import { NavLink, type NavLinkProps } from "react-router-dom";
import { cn } from "../../lib/cn";

type NavigationLinkProps = NavLinkProps & {
  compact?: boolean;
};

export function NavigationLink({
  className,
  compact = false,
  children,
  ...props
}: NavigationLinkProps) {
  return (
    <NavLink
      className={({ isActive, isPending, isTransitioning }) =>
        cn(
          "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
          isActive
            ? "text-accent-dark"
            : "text-muted hover:text-ink",
          compact &&
            (isActive
              ? "block rounded-xl bg-accent-soft px-4 py-3 text-base"
              : "block rounded-xl px-4 py-3 text-base"),
          typeof className === "function"
            ? className({ isActive, isPending, isTransitioning })
            : className,
        )
      }
      {...props}
    >
      {(renderProps) => (
        <>
          {!compact && renderProps.isActive && (
            <motion.span
              aria-hidden="true"
              layoutId="primary-nav-active-pill"
              className="absolute inset-0 -z-10 rounded-full bg-accent-soft"
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            />
          )}
          <span className="relative z-10">
            {typeof children === "function" ? children(renderProps) : children}
          </span>
        </>
      )}
    </NavLink>
  );
}
