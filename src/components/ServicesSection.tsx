import { motion, useReducedMotion } from "framer-motion";
import {
  slideInLeft,
  slideInRight,
  staggerContainer,
  transition,
  viewportScroll,
} from "@/lib/motion-presets";

const services = [
  { label: "Direct Job Placement", desc: "We find and connect you with roles that match your skills, no mass applying." },
  { label: "Resume & Profile Weaponization", desc: "We rewrite your narrative to pass AI scanners and impress humans." },
  { label: "Interview Execution", desc: "Tactical prep that turns interviews into offers, not just practice rounds." },
  { label: "Post-Hire Support", desc: "Ongoing support to ensure you thrive, not just survive, in your new role." },
];

const ServicesSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="relative py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportScroll}
          >
            <span className="font-display text-sm font-semibold uppercase tracking-widest text-primary">
              What We Do
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl">
              We don't believe in "coaching."
              <br />
              <span className="text-primary">We believe in execution.</span>
            </h2>
            <p className="mt-6 font-body text-muted-foreground leading-relaxed">
              We provide a direct service that grows developer careers by
              connecting you with roles quickly and efficiently, bypassing the
              usual job-hunting hassles. We don't just drop you at the door,
              we provide the support infrastructure you need after you're hired.
            </p>
          </motion.div>

          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportScroll}
          >
            <motion.div
              variants={staggerContainer(0.1, 0.05)}
              initial="hidden"
              whileInView="visible"
              viewport={viewportScroll}
              className="space-y-4"
            >
              {services.map((service) => (
                <motion.div
                  key={service.label}
                  variants={{
                    hidden: { opacity: 0, x: 32 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: transition.smoothFast,
                    },
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          x: 8,
                          y: -2,
                          boxShadow: "0 12px 40px -12px hsl(var(--primary) / 0.25)",
                          transition: transition.spring,
                        }
                  }
                  className="rounded-lg border border-border bg-background p-6 transition-colors hover:border-primary/30"
                >
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {service.label}
                  </h3>
                  <p className="mt-1 font-body text-sm text-muted-foreground">
                    {service.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
