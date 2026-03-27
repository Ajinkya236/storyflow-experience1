import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative py-24 overflow-hidden bg-primary">
      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-primary-foreground">
            Built for <span className="text-warm">80,000+</span> Learners
          </h2>
          <p className="text-primary-foreground/70 text-lg max-w-xl mx-auto mb-8">
            Powering enterprise learning across Jio, JPL, Hydrocarbons, and Retail verticals.
          </p>
          <div className="h-px max-w-xs mx-auto mb-8 bg-primary-foreground/20" />
          <p className="text-primary-foreground/50 text-sm">
            LMS Platform Team — Year in Review
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
