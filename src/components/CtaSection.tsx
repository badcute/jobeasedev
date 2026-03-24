import { motion, useReducedMotion } from "framer-motion";
import { scaleIn, transition, viewportScroll } from "@/lib/motion-presets";

const CtaSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="cta" className="relative py-32">
      <div className="container mx-auto px-6">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={viewportScroll}
          className="relative mx-auto max-w-3xl rounded-2xl border border-primary/20 bg-card p-12 text-center shadow-[var(--shadow-glow)] sm:p-16 overflow-hidden"
        >
          {!reduceMotion && (
            <motion.div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-40"
              aria-hidden
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.4 }}
              viewport={viewportScroll}
              animate={{
                boxShadow: [
                  "0 0 0 0 hsl(var(--primary) / 0)",
                  "0 0 80px 2px hsl(var(--primary) / 0.12)",
                  "0 0 0 0 hsl(var(--primary) / 0)",
                ],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
          <div className="relative z-10">
            <motion.h2
              className="font-display text-4xl font-bold text-foreground sm:text-5xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportScroll}
              transition={{ ...transition.smooth, delay: 0.1 }}
            >
              Stop being a statistic.
            </motion.h2>
            <motion.p
              className="mx-auto mt-6 max-w-lg font-body text-lg text-muted-foreground"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportScroll}
              transition={{ ...transition.smoothFast, delay: 0.2 }}
            >
              The market is hard, but it isn't impossible, if you have the right
              leverage. We will land you a job in{" "}
              <span className="font-semibold text-primary">3 months</span>.
            </motion.p>
            <motion.div
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportScroll}
              transition={{ ...transition.smoothFast, delay: 0.32 }}
            >
              <motion.a
                href="https://calendly.com/jobeasidev/30min"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-primary px-10 py-4 font-display text-base font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-glow)]"
                whileHover={reduceMotion ? undefined : { scale: 1.04, y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                transition={transition.micro}
              >
                Let's Talk →
              </motion.a>
            </motion.div>
            <motion.p
              className="mt-6 font-body text-xs text-muted-foreground"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={viewportScroll}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              No commitment. No sales pitch. Just a conversation about your career.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
