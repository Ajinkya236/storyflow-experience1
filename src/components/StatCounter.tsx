import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface StatCounterProps {
  value: string;
  label: string;
  suffix?: string;
  light?: boolean;
}

const StatCounter = ({ value, label, suffix = "", light = false }: StatCounterProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");
  const numericValue = parseInt(value.replace(/[^0-9]/g, ""));

  useEffect(() => {
    if (!isInView) return;
    const duration = 1500;
    const steps = 40;
    const increment = numericValue / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(Math.round(increment * step), numericValue);
      setDisplay(current.toLocaleString());
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, numericValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="text-center"
    >
      <div className={`font-display text-4xl md:text-5xl font-bold ${light ? "text-primary-foreground" : "text-gradient-primary"}`}>
        {display}{suffix}
      </div>
      <div className={`text-sm mt-2 ${light ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{label}</div>
    </motion.div>
  );
};

export default StatCounter;
