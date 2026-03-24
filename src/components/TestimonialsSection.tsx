import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import peopleBg from "@/assets/people.png";
import {
  fadeUp,
  staggerContainer,
  transition,
  viewportScroll,
} from "@/lib/motion-presets";

const testimonials = [
  {
    name: "Marcus T.",
    role: "Senior Frontend Engineer",
    avatar: "",
    initials: "MT",
    quote:
      "I was mass-applying for 6 months with zero callbacks. JobEaseDev landed me a role in 9 weeks. The difference was night and day.",
    result: "Placed in 9 weeks",
  },
  {
    name: "Priya S.",
    role: "Full-Stack Developer",
    avatar: "",
    initials: "PS",
    quote:
      "They didn't just help me get hired, they helped me survive the first 90 days. The post-hire support is genuinely unique.",
    result: "Still employed 14 months later",
  },
  {
    name: "James K.",
    role: "DevOps Engineer",
    avatar: "",
    initials: "JK",
    quote:
      "After being laid off twice in one year, I was burned out. Their team handled everything, positioning, outreach, prep. I just showed up.",
    result: "Placed in 11 weeks",
  },
  {
    name: "Elena R.",
    role: "Backend Engineer",
    avatar: "",
    initials: "ER",
    quote:
      "Every 'career coach' I tried gave me the same recycled advice. JobEaseDev actually executed. They treated my job search like a campaign.",
    result: "3 offers in 10 weeks",
  },
];

const TestimonialsSection = () => {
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
      id="testimonials"
      ref={sectionRef}
      className="relative overflow-hidden py-28"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center opacity-30 will-change-transform"
        style={{
          backgroundImage: `url(${peopleBg})`,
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
          className="text-center"
        >
          <span className="inline-block mb-4 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-primary">
            Client Results
          </span>
          <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
            Don't take our word for it.
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-lg text-muted-foreground">
            Real developers. Real placements. Real careers saved.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer(0.1, 0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportScroll}
          className="mt-16 grid gap-6 sm:grid-cols-2"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={{
                hidden: { opacity: 0, y: 40, scale: 0.97 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: transition.smooth,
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
              className="rounded-2xl border border-border bg-card p-8 flex flex-col justify-between hover:border-primary/25 hover:shadow-xl transition-shadow"
            >
              <p className="font-body text-base leading-relaxed text-muted-foreground italic">
                "{t.quote}"
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10 border border-border">
                    {t.avatar && <AvatarImage src={t.avatar} alt={t.name} />}
                    <AvatarFallback className="bg-primary/10 text-primary font-display text-sm font-bold">
                      {t.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-display text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="font-body text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 font-display text-xs font-semibold text-primary">
                  {t.result}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
