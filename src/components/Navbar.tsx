import { motion } from "framer-motion";
import { easeOutExpo, transition } from "@/lib/motion-presets";
import ThemeToggle from "./ThemeToggle";

const navLinks = [
  { href: "#problem", label: "The Problem" },
  { href: "#approach", label: "Our Approach" },
  { href: "#services", label: "Services" },
];

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: easeOutExpo }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl"
    >
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        <motion.a
          href="#"
          className="font-display text-xl font-bold text-foreground tracking-tight"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: easeOutExpo }}
        >
          JobEaseDev
        </motion.a>
        <div className="hidden md:flex items-center gap-8 font-body text-sm text-muted-foreground">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="hover:text-foreground transition-colors"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.2 + i * 0.06, ease: easeOutExpo }}
            >
              {link.label}
            </motion.a>
          ))}
        </div>
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: easeOutExpo }}
        >
          <ThemeToggle />
          <motion.a
            href="#cta"
            className="rounded-md bg-primary px-5 py-2.5 font-display text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-glow)]"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={transition.micro}
          >
            Let's Talk
          </motion.a>
        </motion.div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
