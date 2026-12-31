import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { inputClass } from "../components/FormField";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      setError("Enter both email and password to continue.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen w-full flex bg-cream">
      {/* Branding hero — left panel */}
      <div className="hidden lg:flex relative w-[46%] bg-forest-gradient overflow-hidden flex-col justify-between p-12">
        <div className="pointer-events-none absolute inset-0">
          <motion.div
            className="absolute top-16 -left-10 w-64 h-64 rounded-full bg-white/10"
            animate={{ y: [0, -18, 0], x: [0, 12, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-10 right-0 w-72 h-72 rounded-full bg-marigold/20"
            animate={{ y: [0, 16, 0], x: [0, -10, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full bg-sage/10"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          {["🌱", "🌾", "🚜", "🍃"].map((e, i) => (
            <motion.span
              key={i}
              className="absolute text-3xl opacity-70"
              style={{
                top: `${18 + i * 20}%`,
                left: `${10 + (i % 2) * 68}%`,
              }}
              animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
            >
              {e}
            </motion.span>
          ))}
        </div>

        <div className="relative flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center text-2xl">
            🌾
          </div>
          <span className="font-display font-bold text-xl text-white tracking-tight">
            SmartKhedut
          </span>
        </div>

        <div className="relative">
          <p className="font-display text-4xl font-bold text-white leading-tight mb-4">
            Run the platform
            <br />
            farmers rely on.
          </p>
          <p className="text-forest-50/85 text-[15px] leading-relaxed max-w-sm">
            Manage trade &amp; market categories, review farmers, and keep
            government schemes up to date — all from one console.
          </p>
        </div>

        <div className="relative flex items-center gap-2 text-forest-50/80 text-sm">
          <ShieldCheck size={16} />
          Secure admin access, restricted to authorized staff
        </div>
      </div>

      {/* Form — right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm"
        >
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-10 h-10 rounded-xl bg-forest-gradient flex items-center justify-center text-xl">
              🌾
            </div>
            <span className="font-display font-bold text-lg text-ink">SmartKhedut</span>
          </div>

          <h1 className="font-display text-2xl font-bold text-ink mb-1.5">
            Welcome back, Admin
          </h1>
          <p className="text-mute text-sm mb-8">
            Sign in to manage categories, users and schemes.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <label className="block mb-4">
              <span className="text-sm font-semibold text-ink mb-1.5 block">Email address</span>
              <div className="relative">
                <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@smartkhedut.in"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </label>

            <label className="block mb-2">
              <span className="text-sm font-semibold text-ink mb-1.5 block">Password</span>
              <div className="relative">
                <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`${inputClass} pl-11 pr-11`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-mute hover:text-forest-600"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            <div className="flex items-center justify-between mb-6 mt-3">
              <label className="flex items-center gap-2 text-sm text-mute cursor-pointer select-none">
                <input type="checkbox" className="accent-forest-500 w-4 h-4 rounded" />
                Remember me
              </label>
              <button type="button" className="text-sm font-semibold text-forest-600 hover:text-forest-700">
                Forgot password?
              </button>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-3 py-2 mb-4"
              >
                {error}
              </motion.p>
            )}

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={submitting}
              className="w-full bg-forest-gradient text-white font-semibold rounded-xl py-3 flex items-center justify-center gap-2 shadow-card hover:shadow-lift transition-shadow disabled:opacity-60"
            >
              {submitting ? "Signing in..." : "Sign in to console"}
              {!submitting && <ArrowRight size={17} />}
            </motion.button>
          </form>

          <p className="text-xs text-mute text-center mt-8">
            Default seeded admin: admin@smartkhedut.in / Admin@123
          </p>
        </motion.div>
      </div>
    </div>
  );
}
