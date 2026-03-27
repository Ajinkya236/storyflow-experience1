import { motion } from "framer-motion";

const Navbar = () => {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-primary/95 border-b border-primary-foreground/10"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-display font-bold text-lg tracking-tight text-primary-foreground">
          <span className="text-warm">LMS</span> Platform
        </span>
        <span className="text-xs text-primary-foreground/70 tracking-widest uppercase">
          Year in Review
        </span>
      </div>
    </motion.nav>
  );
};

export default Navbar;
