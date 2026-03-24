import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";

const SPRING_RING = { stiffness: 280, damping: 28, mass: 0.45 };
const SPRING_HOVER = { stiffness: 420, damping: 32, mass: 0.35 };

const interactiveSelector =
  "a, button, input, textarea, select, [role='button'], [data-cursor-hover], label[for]";

function isInteractiveTarget(el: EventTarget | null): boolean {
  if (!(el instanceof Element)) return false;
  return el.closest(interactiveSelector) !== null;
}

/**
 * Custom cursor: crisp dot + spring-lagged ring. Disabled for touch / reduced motion.
 */
const MouseCursor = () => {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, SPRING_RING);
  const ringY = useSpring(mouseY, SPRING_RING);

  const [hovering, setHovering] = useState(false);
  const scale = useSpring(1, SPRING_HOVER);

  useEffect(() => {
    if (reduceMotion) {
      setActive(false);
      return;
    }
    const finePointer = window.matchMedia("(pointer: fine)");
    const update = () => setActive(finePointer.matches);
    update();
    finePointer.addEventListener("change", update);
    return () => finePointer.removeEventListener("change", update);
  }, [reduceMotion]);

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    const prevCursor = root.style.cursor;
    root.style.cursor = "none";
    root.classList.add("custom-cursor");
    return () => {
      root.style.cursor = prevCursor;
      root.classList.remove("custom-cursor");
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setHovering(isInteractiveTarget(e.target));
    };

    const onLeave = () => {
      mouseX.set(-100);
      mouseY.set(-100);
      setHovering(false);
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [active, mouseX, mouseY]);

  useEffect(() => {
    scale.set(hovering ? 1.65 : 1);
  }, [hovering, scale]);

  if (!active) return null;

  return (
    <>
      {/* Lagging ring */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
        style={{ left: ringX, top: ringY }}
        aria-hidden
      >
        <motion.div
          className="h-9 w-9 rounded-full border-2 border-primary/80 bg-background/20 backdrop-blur-[2px] shadow-[0_0_28px_hsl(var(--primary)/0.25)] dark:bg-background/10"
          style={{ scale }}
        />
      </motion.div>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[101] -translate-x-1/2 -translate-y-1/2"
        style={{ left: mouseX, top: mouseY }}
        aria-hidden
      >
        <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_hsl(var(--primary)/0.9)]" />
      </motion.div>
    </>
  );
};

export default MouseCursor;
