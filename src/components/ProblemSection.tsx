import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import problemBg from "@/assets/mass-job.png";
import {
  fadeUp,
  staggerContainer,
  transition,
  viewportScroll,
} from "@/lib/motion-presets";

const problems = [
  {
    number: "01",
    title: "The Ghost Machine",
    description:
      "Veteran engineers with golden-ticket resumes apply to 250+ roles only to be ghosted by unthinking keyword scanners. Your talent isn't the problem, the system is.",
  },
  {
    number: "02",
    title: "The Triple Threat",
    description:
      "Companies want a Dev, an AI Architect, and a DevOps specialist, all in one person, for the price of one. The job descriptions are compressed. The expectations are insane.",
  },
  {
    number: "03",
    title: "The Outdated Map",
    description:
      "If you've sent 500 applications with no offers, you're using a map from 2016 to navigate a world that changed in 2026. The old playbook is dead.",
  },
];

const ProblemSection = () => {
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

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="relative overflow-hidden py-32"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center opacity-30 will-change-transform"
        style={{
          backgroundImage: `url(${problemBg})`,
          y: bgY,
          scale: bgScale,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportScroll}
          className="mb-16"
        >
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            The Problem
          </span>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
            Someone is still getting your job.<br />
            <span className="text-muted-foreground">Here's why.</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.14, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportScroll}
          className="grid gap-8 md:grid-cols-3"
        >
          {problems.map((item) => (
            <motion.div
              key={item.number}
              variants={{
                hidden: { opacity: 0, y: 36 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: transition.smoothFast,
                },
              }}
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -6,
                      transition: transition.spring,
                    }
              }
              className="group rounded-xl border border-border bg-background p-8 transition-shadow hover:border-primary/30 hover:shadow-[var(--shadow-glow)]"
            >
              <span className="font-display text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                {item.number}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProblemSection;
