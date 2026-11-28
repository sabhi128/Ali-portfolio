import { RefObject, useEffect, useRef, useState } from "react";
import { useScrollDirection, type ScrollDirection } from "./useScrollDirection";

export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  threshold = 0.12,
  rootMargin = "0px 0px -6% 0px"
): {
  ref: RefObject<T>;
  visible: boolean;
  direction: ScrollDirection;
  progress: number;
} {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const direction = useScrollDirection();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        setProgress(entry.intersectionRatio);
      },
      { threshold: [0, threshold, 0.25, 0.5, 0.75, 1], rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return { ref, visible, direction, progress };
}