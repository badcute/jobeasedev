import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import heroBg from "@/assets/hero-bg.jpg";
import { easeOutExpo, staggerContainer, transition } from "@/lib/motion-presets";

const stats = [
  { stat: "3 Months", label: "Average Placement" },
  { stat: "Zero", label: "Career Coaches" },
  { stat: "100%", label: "Post-Hire Support" },
];

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 140],
  );
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 1.08],
  );

  const heroEase = reduceMotion ? undefined : easeOutExpo;

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center opacity-30 will-change-transform"
        style={{
          backgroundImage: `url(${heroBg})`,
          y: bgY,
          scale: bgScale,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />

      <div className="container relative z-10 mx-auto px-6 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.75,
            delay: 0.08,
            ease: heroEase,
          }}
        >
          <span className="inline-block mb-6 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-primary">
            Career Execution Agency
          </span>
        </motion.div>

        <motion.h1
          initial={
            reduceMotion
              ? { opacity: 0, y: 24 }
              : { opacity: 0, y: 40, filter: "blur(12px)" }
          }
          animate={
            reduceMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          transition={{ duration: 0.95, delay: 0.22, ease: heroEase }}
          className="mx-auto max-w-4xl font-display text-5xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          The Job Market is a Mess.
          <br />
          <span className="text-primary">We Fix That.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: heroEase }}
          className="mx-auto mt-8 max-w-2xl font-body text-lg leading-relaxed text-muted-foreground"
        >
          No career coaches. No vague advice. We provide a direct service that
          lands developers jobs in 3 months, and keeps them employed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.58, ease: heroEase }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#cta"
            className="rounded-md bg-primary px-8 py-4 font-display text-base font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-glow)]"
            whileHover={reduceMotion ? undefined : { scale: 1.03, y: -2 }}
            whileTap={reduceMotion ? undefined : { scale: 0.98 }}
            transition={transition.micro}
          >
            Land Your Next Role →
          </motion.a>
          <motion.a
            href="#problem"
            className="rounded-md border border-border px-8 py-4 font-display text-base font-semibold text-foreground transition-colors hover:bg-secondary"
            whileHover={reduceMotion ? undefined : { scale: 1.02, y: -1 }}
            whileTap={reduceMotion ? undefined : { scale: 0.99 }}
            transition={transition.micro}
          >
            See the Data
          </motion.a>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.12, 0.35)}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-8 border-t border-border pt-10"
        >
          {stats.map((item) => (
            <motion.div
              key={item.label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: transition.springSoft,
                },
              }}
              className="text-center"
            >
              <div className="font-display text-3xl font-bold text-primary">
                {item.stat}
              </div>
              <div className="mt-1 font-body text-sm text-muted-foreground">
                {item.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
