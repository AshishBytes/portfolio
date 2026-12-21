import { useCallback } from "react";

interface ViewTransitionOptions {
  /**
   * Coordinates where the transition should originate from.
   * If not provided, the transition will be instant.
   */
  x?: number;
  y?: number;
}

/**
 * Hook to handle View Transitions API with circular reveal animation.
 * Respects prefers-reduced-motion and provides fallback for unsupported browsers.
 */
export function useViewTransition() {
  const startTransition = useCallback(
    async (
      callback: () => void | Promise<void>,
      options?: ViewTransitionOptions,
    ) => {
      // Check if user prefers reduced motion
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // Check if View Transitions API is supported
      const viewTransitionDoc = document as Document & {
        startViewTransition?: (callback: () => void | Promise<void>) => {
          finished: Promise<void>;
        };
      };
      const supportsViewTransitions =
        typeof viewTransitionDoc.startViewTransition === "function";

      // If reduced motion, just run the callback immediately
      if (prefersReducedMotion) {
        await callback();
        return;
      }

      // If View Transitions not supported, fall back to instant switch
      if (!supportsViewTransitions) {
        await callback();
        return;
      }

      // If we have coordinates, set up the circular reveal animation
      if (options?.x !== undefined && options?.y !== undefined) {
        const { x, y } = options;

        // Calculate the radius needed to cover the entire viewport
        // We need to reach from the click point to the farthest corner
        const endRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y),
        );

        // Set CSS custom properties for the animation
        document.documentElement.style.setProperty("--x", `${x}px`);
        document.documentElement.style.setProperty("--y", `${y}px`);
        document.documentElement.style.setProperty(
          "--end-radius",
          `${endRadius}px`,
        );
      }

      // Start the view transition
      const transition = viewTransitionDoc.startViewTransition!(async () => {
        await callback();
      });

      // Wait for the transition to finish
      try {
        await transition.finished;
      } catch {
        // Transition was skipped or interrupted, that's okay
      }
    },
    [],
  );

  return { startTransition };
}
