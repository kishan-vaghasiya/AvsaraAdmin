import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Plus, Search, Sprout } from "lucide-react";
import CategoryCard from "../components/CategoryCard";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import FormField, { inputClass } from "../components/FormField";
import {
  listTradeCategories,
  createTradeCategory,
  updateTradeCategory,
  deleteTradeCategory,
} from "../services/tradeCategoryService";

const emojiChoices = ["🥬", "🌾", "🥜", "🍇", "🫘", "🌶️", "🍅", "🥔", "🌽", "🍋", "🍎", "🥕"];

const emptyForm = { name: "", nameEn: "", nameHi: "", icon: "🥬", active: true };

// The API returns Mongo's `_id`; the rest of this page (and CategoryCard)
// was written against a simple `id` field, so we normalise on the way in.
const normalize = (c) => ({ ...c, id: c._id ?? c.id });

export default function TradeCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function fetchCategories() {
    setLoading(true);
    setError("");
    try {
      const data = await listTradeCategories();
      setCategories(data.map(normalize));
    } catch (err) {
      setError(err.message || "Could not load trade categories");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchCategories();
  }, []);

  const filtered = useMemo(
    () =>
      categories.filter(
        (c) =>
          c.name.includes(query) || c.nameEn.toLowerCase().includes(query.toLowerCase())
      ),
    [categories, query]
  );

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(category) {
    setEditing(category);
    setForm(category);
    setModalOpen(true);
  }

  async function handleToggle(id) {
    const target = categories.find((c) => c.id === id);
    if (!target) return;
    // Optimistic update, rolled back if the API call fails.
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, active: !c.active } : c)));
    try {
      await updateTradeCategory(id, { active: !target.active });
    } catch (err) {
      setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, active: target.active } : c)));
      setError(err.message || "Could not update category");
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.name || !form.nameEn) return;

    try {
      if (editing) {
        const updated = await updateTradeCategory(editing.id, {
          name: form.name,
          nameEn: form.nameEn,
          nameHi: form.nameHi,
          icon: form.icon,
          active: form.active,
        });
        setCategories((prev) => prev.map((c) => (c.id === editing.id ? normalize(updated) : c)));
      } else {
        const created = await createTradeCategory({
          name: form.name,
          nameEn: form.nameEn,
          nameHi: form.nameHi,
          icon: form.icon,
          active: form.active,
        });
        setCategories((prev) => [normalize(created), ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err.message || "Could not save category");
    }
  }

  async function handleDeleteConfirmed() {
    const target = deleteTarget;
    setDeleteTarget(null);
    try {
      await deleteTradeCategory(target.id);
      setCategories((prev) => prev.filter((c) => c.id !== target.id));
    } catch (err) {
      setError(err.message || "Could not delete category");
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between mb-6">
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search trade categories..."
            className={`${inputClass} pl-11 bg-white`}
          />
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 bg-forest-gradient text-white font-semibold rounded-xl px-5 py-2.5 shadow-soft hover:shadow-card transition-shadow shrink-0"
        >
          <Plus size={17} />
          Add category
        </button>
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white rounded-3xl border border-forest-50">
          <EmptyState icon="⏳" title="Loading categories..." subtitle="" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-forest-50">
          <EmptyState
            icon="🌱"
            title="No categories found"
            subtitle="Try a different search, or add a new trade category to get started."
          />
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          <AnimatePresence>
            {filtered.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onEdit={openEdit}
                onDelete={setDeleteTarget}
                onToggle={handleToggle}
                accent="marigold"
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit category" : "Add trade category"}
        subtitle="Shown to farmers in the Trade tab"
      >
        <form onSubmit={handleSave}>
          <FormField label="Icon">
            <div className="flex flex-wrap gap-2">
              {emojiChoices.map((emoji) => (
                <button
                  type="button"
                  key={emoji}
                  onClick={() => setForm((f) => ({ ...f, icon: emoji }))}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl border transition-colors ${
                    form.icon === emoji
                      ? "border-forest-500 bg-forest-50"
                      : "border-forest-100 hover:bg-cream"
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </FormField>

          <FormField label="Name (Gujarati)" required>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="દા.ત., શાકભાજી"
              className={inputClass}
            />
          </FormField>

          <FormField label="Name (English)" required>
            <input
              value={form.nameEn}
              onChange={(e) => setForm((f) => ({ ...f, nameEn: e.target.value }))}
              placeholder="e.g., Vegetables"
              className={inputClass}
            />
          </FormField>

          <FormField label="Name (Hindi)">
            <input
              value={form.nameHi}
              onChange={(e) => setForm((f) => ({ ...f, nameHi: e.target.value }))}
              placeholder="उदा., सब्जियां"
              className={inputClass}
            />
          </FormField>

          <div className="flex items-center justify-between bg-cream/60 rounded-xl px-4 py-3 mb-5 mt-1">
            <div>
              <p className="text-sm font-semibold text-ink">Visible to farmers</p>
              <p className="text-xs text-mute">Hidden categories won't appear in the app</p>
            </div>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, active: !f.active }))}
              className={`relative w-12 h-7 rounded-full transition-colors ${
                form.active ? "bg-forest-500" : "bg-forest-100"
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all ${
                  form.active ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="flex gap-3">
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
              {editing ? "Save changes" : "Add category"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this category?"
        message={
          deleteTarget
            ? `“${deleteTarget.name}” will be removed from the Trade tab. This can't be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
