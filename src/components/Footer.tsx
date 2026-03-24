import { motion } from "framer-motion";
import { fadeUpFast, viewportScroll } from "@/lib/motion-presets";

/** Bottom-of-page: slightly lower threshold so short footers still intersect reliably */
const footerViewport = { ...viewportScroll, amount: 0.2 } as const;

const Footer = () => {
  return (
    <motion.footer
      variants={fadeUpFast}
      initial="hidden"
      whileInView="visible"
      viewport={footerViewport}
      className="relative z-10 border-t border-border bg-card py-10"
    >
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <span className="font-display text-lg font-bold text-foreground tracking-tight">
          JobEaseDev
        </span>
        <span className="font-body text-sm text-muted-foreground">
          © {new Date().getFullYear()} JobEaseDev. All rights reserved.
        </span>
      </div>
    </motion.footer>
  );
};

export default Footer;
