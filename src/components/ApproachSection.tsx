import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import laptopBg from "@/assets/laptop.png";
import {
  fadeUp,
  staggerContainer,
  transition,
  viewportScroll,
} from "@/lib/motion-presets";

const advantages = [
  {
    icon: "⚡",
    title: "Extreme Efficiency",
    description:
      "We position you as someone who can do the work of three by leveraging AI and automation. You meet compressed job descriptions head-on.",
  },
  {
    icon: "🎯",
    title: "Strategic Velocity",
    description:
      "We don't wait for a human to find you in a pile of 500 resumes. We bypass the noise and connect you directly with decision-makers.",
  },
  {
    icon: "🛡️",
    title: "The Safety Net",
    description:
      "We don't stop at the offer. If something goes south, we provide the support infrastructure to keep you employed, or move you fast.",
  },
];

const ApproachSection = () => {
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
      id="approach"
      className="relative overflow-hidden py-32"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center opacity-30 will-change-transform"
        style={{
          backgroundImage: `url(${laptopBg})`,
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
          className="text-center mb-16"
        >
          <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
            Our Approach
          </span>
          <h2 className="mt-4 font-display text-4xl font-bold text-foreground sm:text-5xl">
            The "New" Top 1% Advantage
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-muted-foreground">
            The candidates winning the few remaining seats are doing three things differently. We make sure you do all of them.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.12, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportScroll}
          className="grid gap-6 md:grid-cols-3"
        >
          {advantages.map((item) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: transition.smooth,
                },
              }}
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -8,
                      scale: 1.02,
                      transition: transition.spring,
                    }
              }
              className="relative overflow-hidden rounded-xl border border-border bg-card p-10 transition-shadow hover:border-primary/30 hover:shadow-lg"
            >
              <motion.div
                className="text-4xl mb-6 inline-block"
                whileHover={reduceMotion ? undefined : { scale: 1.12, y: -2 }}
                transition={transition.spring}
              >
                {item.icon}
              </motion.div>
              <h3 className="font-display text-xl font-bold text-foreground">{item.title}</h3>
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

export default ApproachSection;
