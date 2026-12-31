import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

function useCountUp(target, inView, duration = 1.1) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = null;
    let raf;
    function tick(ts) {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);

  return value;
}

export default function StatCard({ icon: Icon, label, value, suffix = "", accent = "forest", delta }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const animated = useCountUp(value, inView);

  const accents = {
    forest: "bg-forest-50 text-forest-600",
    marigold: "bg-marigold-light/40 text-marigold-deep",
    sage: "bg-sage-light/50 text-forest-700",
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-3xl p-5 shadow-soft border border-forest-50 hover:shadow-card transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${accents[accent]}`}>
          <Icon size={20} strokeWidth={2.2} />
        </div>
        {delta && (
          <span className="text-xs font-semibold text-forest-600 bg-forest-50 px-2 py-1 rounded-full">
            {delta}
          </span>
        )}
      </div>
      <p className="font-display text-3xl font-bold text-ink tracking-tight">
        {animated.toLocaleString("en-IN")}
        {suffix}
      </p>
      <p className="text-sm text-mute mt-1">{label}</p>
    </motion.div>
  );
}
