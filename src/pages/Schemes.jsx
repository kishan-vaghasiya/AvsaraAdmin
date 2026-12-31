import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Landmark, CreditCard, Droplet, ShieldCheck } from "lucide-react";
import Toggle from "../components/Toggle";
import Modal from "../components/Modal";
import EmptyState from "../components/EmptyState";
import FormField, { inputClass } from "../components/FormField";
import { listSchemes, createScheme, toggleScheme } from "../services/schemeService";

const tagIcon = {
  "PM Scheme": Landmark,
  Loan: CreditCard,
  Insurance: ShieldCheck,
  Subsidy: Droplet,
};

const tagColor = {
  "PM Scheme": "bg-forest-50 text-forest-600",
  Loan: "bg-marigold-light/40 text-marigold-deep",
  Insurance: "bg-sage-light/50 text-forest-700",
  Subsidy: "bg-forest-50 text-forest-600",
};

const emptyForm = { name: "", nameEn: "", nameHi: "", tag: "PM Scheme", benefit: "", active: true };

const normalize = (s) => ({ ...s, id: s._id ?? s.id });

export default function Schemes() {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    async function fetchSchemes() {
      setLoading(true);
      setError("");
      try {
        const res = await listSchemes();
        setSchemes(res.data.map(normalize));
      } catch (err) {
        setError(err.message || "Could not load schemes");
      } finally {
        setLoading(false);
      }
    }
    fetchSchemes();
  }, []);

  async function toggle(id) {
    const target = schemes.find((s) => s.id === id);
    if (!target) return;
    setSchemes((prev) => prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
    try {
      await toggleScheme(id);
    } catch (err) {
      setSchemes((prev) => prev.map((s) => (s.id === id ? { ...s, active: target.active } : s)));
      setError(err.message || "Could not update scheme");
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.name || !form.nameEn) return;
    try {
      const created = await createScheme(form);
      setSchemes((prev) => [normalize(created), ...prev]);
      setModalOpen(false);
      setForm(emptyForm);
    } catch (err) {
      setError(err.message || "Could not create scheme");
    }
  }

  return (
    <div>
      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
          {error}
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-mute">{loading ? "Loading..." : `${schemes.length} schemes configured`}</p>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 bg-forest-gradient text-white font-semibold rounded-xl px-5 py-2.5 shadow-soft hover:shadow-card transition-shadow"
        >
          <Plus size={17} />
          Add scheme
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <AnimatePresence>
          {schemes.map((s) => {
            const Icon = tagIcon[s.tag] || Landmark;
            return (
              <motion.div
                layout
                key={s.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`bg-white rounded-3xl p-5 border border-forest-50 shadow-soft ${
                  !s.active ? "opacity-60" : ""
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center ${tagColor[s.tag]}`}>
                    <Icon size={19} />
                  </div>
                  <Toggle checked={s.active} onChange={() => toggle(s.id)} size="sm" />
                </div>
                <p className="font-display font-bold text-ink leading-snug mb-0.5">{s.name}</p>
                <p className="text-xs text-mute mb-3">{s.nameEn}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tagColor[s.tag]}`}>
                    {s.tag}
                  </span>
                  <span className="text-sm font-bold text-ink">{s.benefit}</span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add scheme" subtitle="Shown in the Schemes tab">
        <form onSubmit={handleSave}>
          <FormField label="Name (Gujarati)" required>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="યોજનાનું નામ"
              className={inputClass}
            />
          </FormField>
          <FormField label="Name (English)" required>
            <input
              value={form.nameEn}
              onChange={(e) => setForm((f) => ({ ...f, nameEn: e.target.value }))}
              placeholder="Scheme name"
              className={inputClass}
            />
          </FormField>
          <FormField label="Name (Hindi)">
            <input
              value={form.nameHi}
              onChange={(e) => setForm((f) => ({ ...f, nameHi: e.target.value }))}
              placeholder="योजना का नाम"
              className={inputClass}
            />
          </FormField>
          <FormField label="Category">
            <select
              value={form.tag}
              onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
              className={inputClass}
            >
              {Object.keys(tagIcon).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </FormField>
          <FormField label="Benefit" required>
            <input
              value={form.benefit}
              onChange={(e) => setForm((f) => ({ ...f, benefit: e.target.value }))}
              placeholder="e.g., ₹6,000/year"
              className={inputClass}
            />
          </FormField>
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="flex-1 rounded-xl border border-forest-100 py-2.5 text-sm font-semibold text-ink hover:bg-cream"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 rounded-xl bg-forest-gradient py-2.5 text-sm font-semibold text-white shadow-soft"
            >
              Add scheme
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
