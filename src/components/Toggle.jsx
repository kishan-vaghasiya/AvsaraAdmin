import { motion } from "framer-motion";

export default function Toggle({ checked, onChange, size = "md" }) {
  const dims =
    size === "sm"
      ? { track: "w-10 h-6", knob: 18, pad: 3 }
      : { track: "w-12 h-7", knob: 22, pad: 3 };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative ${dims.track} rounded-full transition-colors duration-300 shrink-0 ${
        checked ? "bg-forest-500" : "bg-forest-100"
      }`}
    >
      <motion.span
        className="absolute top-1/2 rounded-full bg-white shadow-md"
        style={{ width: dims.knob, height: dims.knob, y: "-50%" }}
        animate={{ left: checked ? `calc(100% - ${dims.knob + dims.pad}px)` : dims.pad }}
        transition={{ type: "spring", stiffness: 500, damping: 32 }}
      />
    </button>
  );
}
