import { RefObject, useEffect } from "react";

const MIN_PX = 24;
const SAFETY_PX = 18;

/** Shrinks hero title until every line (including margins) fits — no clipped glyphs. */
export function useFitHeroTitle(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const bounds =
      root.closest<HTMLElement>(".hero__copy") ?? root.parentElement ?? root;

    const fit = () => {
      root.style.fontSize = "";
      const boundsRect = bounds.getBoundingClientRect();
      const maxRight = boundsRect.right - SAFETY_PX;

      let size = parseFloat(getComputedStyle(root).fontSize);
      const lines = root.querySelectorAll<HTMLElement>(".hero__line");

      const overflows = (px: number) => {
        root.style.fontSize = `${px}px`;
        for (const line of lines) {
          const lineRect = line.getBoundingClientRect();
          if (lineRect.right > maxRight) return true;

          const front = line.querySelector<HTMLElement>(".wire-word__front");
          if (front) {
            const frontRect = front.getBoundingClientRect();
            if (frontRect.right > maxRight) return true;
          }
        }
        return false;
      };

      while (overflows(size) && size > MIN_PX) {
        size -= 1;
      }
      root.style.fontSize = `${size}px`;
    };

    fit();
    const t1 = window.setTimeout(fit, 400);
    const t2 = window.setTimeout(fit, 1200);
    const t3 = window.setTimeout(fit, 2000);

    const ro = new ResizeObserver(() => {
      requestAnimationFrame(fit);
    });
    ro.observe(root);
    ro.observe(bounds);

    window.addEventListener("resize", fit);
    const fontsReady = document.fonts?.ready?.then(() => fit());

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      ro.disconnect();
      window.removeEventListener("resize", fit);
      void fontsReady;
    };
  }, [ref]);
}