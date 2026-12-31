import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Plus, Search, MapPin, Package, User, Phone, BadgeCheck } from "lucide-react";
import ListingCard from "../components/ListingCard";
import Modal from "../components/Modal";
import ConfirmDialog from "../components/ConfirmDialog";
import EmptyState from "../components/EmptyState";
import FormField, { inputClass } from "../components/FormField";
import PhotoUrlList from "../components/PhotoUrlList";
import { listTradeCategories } from "../services/tradeCategoryService";
import {
  listTradeListings,
  createTradeListing,
  updateTradeListingStatus,
  deleteTradeListing,
} from "../services/tradeListingService";

const units = ["kg", "quintal", "ton", "piece"];
const unitLabel = { kg: "Kg", quintal: "Quintal", ton: "Ton", piece: "Piece" };
// "hidden" maps to the backend's `rejected` status — same idea, different word.
const statuses = ["All", "active", "pending", "rejected"];
const statusLabels = { All: "All", active: "Active", pending: "Pending", rejected: "Rejected" };

const emptyForm = {
  name: "",
  categoryId: "",
  price: "",
  quantity: "",
  unit: "kg",
  sellerName: "",
  location: "",
  phone: "",
  rating: "",
  verified: false,
  status: "active",
  image: "",
};

// The API returns nested `category`/`seller` objects; this page's UI (and
// ListingCard) was built against a flat shape, so we translate here.
function normalize(l) {
  return {
    id: l._id,
    name: l.name,
    nameEn: l.nameEn || "",
    categoryId: l.category?._id || l.category,
    categoryIcon: l.category?.icon,
    categoryNameEn: l.category?.nameEn,
    price: l.price,
    quantity: l.quantity,
    unit: unitLabel[l.unit] || l.unit,
    sellerName: l.seller?.username || l.sellerName || "",
    phone: l.seller?.mobile || l.phone || "",
    location: l.location || "",
    rating: l.rating || 0,
    verified: !!l.verified,
    status: l.status,
    postedBy: l.postedBy,
    image: l.photos?.[0] || "",
    postedAt: l.createdAt,
  };
}

export default function TradeListings() {
  const [listings, setListings] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeStatus, setActiveStatus] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  useEffect(() => {
    listTradeCategories()
      .then((cats) => setCategories(cats.map((c) => ({ ...c, id: c._id }))))
      .catch(() => {});
  }, []);

  async function fetchListings(nextPage = 1, append = false) {
    setLoading(true);
    setError("");
    try {
      const res = await listTradeListings({
        page: nextPage,
        limit: 12,
        status: activeStatus === "All" ? undefined : activeStatus,
        category: activeCategory === "All" ? undefined : activeCategory,
        search: query || undefined,
      });
      setListings((prev) => (append ? [...prev, ...res.data.map(normalize)] : res.data.map(normalize)));
      setPagination(res.pagination);
      setPage(nextPage);
    } catch (err) {
      setError(err.message || "Could not load trade listings");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const t = setTimeout(() => fetchListings(1, false), 250);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, activeCategory, activeStatus]);

  const filtered = listings; // filtering now happens server-side

  function openAdd() {
    setEditing(null);
    setForm({ ...emptyForm, categoryId: categories[0]?.id || "" });
    setModalOpen(true);
  }

  function openEdit(listing) {
    setEditing(listing);
    setForm({
      ...listing,
      price: String(listing.price),
      quantity: String(listing.quantity),
      unit: Object.keys(unitLabel).find((k) => unitLabel[k] === listing.unit) || "kg",
    });
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!form.name || !form.price || !form.quantity || !form.categoryId) return;

    try {
      if (editing) {
        // Editing here just re-publishes the moderation status/verified flag —
        // full field edits go through the "Approve" flow below for now.
        await updateTradeListingStatus(editing.id, { status: form.status, verified: form.verified });
      } else {
        await createTradeListing({
          name: form.name,
          nameEn: form.nameEn,
          category: form.categoryId,
          price: Number(form.price) || 0,
          quantity: Number(form.quantity) || 0,
          unit: form.unit,
          sellerName: form.sellerName,
          phone: form.phone,
          location: form.location,
          rating: form.rating ? Number(form.rating) : undefined,
          verified: form.verified,
          status: form.status,
          image: form.image,
        });
      }
      setModalOpen(false);
      fetchListings(1, false);
    } catch (err) {
      setError(err.message || "Could not save product post");
    }
  }

  async function handleDeleteConfirmed() {
    const target = deleteTarget;
    setDeleteTarget(null);
    try {
      await deleteTradeListing(target.id);
      setListings((prev) => prev.filter((l) => l.id !== target.id));
    } catch (err) {
      setError(err.message || "Could not delete product post");
    }
  }

  async function handleApprove(listing) {
    setListings((prev) => prev.map((l) => (l.id === listing.id ? { ...l, status: "active", verified: true } : l)));
    try {
      await updateTradeListingStatus(listing.id, { status: "active", verified: true });
    } catch (err) {
      setError(err.message || "Could not approve post");
      fetchListings(1, false);
    }
  }

  return (
    <div>
      <div className="bg-marigold-light/20 border border-marigold/30 rounded-2xl px-4 py-3 mb-6 flex items-start gap-2.5">
        <Package size={17} className="text-marigold-deep mt-0.5 shrink-0" />
        <p className="text-sm text-ink/80">
          Posts added here go straight into the <span className="font-semibold">Trade</span> tab
          of the app, exactly like a farmer's own listing.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between mb-5">
        <div className="relative w-full sm:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products or sellers..."
            className={`${inputClass} pl-11 bg-white`}
          />
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 bg-forest-gradient text-white font-semibold rounded-xl px-5 py-2.5 shadow-soft hover:shadow-card transition-shadow shrink-0"
        >
          <Plus size={17} />
          Add product
        </button>
      </div>

      <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-1">
        <button
          onClick={() => setActiveCategory("All")}
          className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
            activeCategory === "All"
              ? "bg-forest-500 text-white shadow-soft"
              : "bg-white text-ink border border-forest-100 hover:bg-forest-50"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.id)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
              activeCategory === c.id
                ? "bg-forest-500 text-white shadow-soft"
                : "bg-white text-ink border border-forest-100 hover:bg-forest-50"
            }`}
          >
            <span>{c.icon}</span>
            {c.nameEn}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 mb-6">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setActiveStatus(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${
              activeStatus === s
                ? "bg-ink text-white"
                : "bg-white text-mute border border-forest-100 hover:bg-cream"
            }`}
          >
            {statusLabels[s]}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-2.5">
          {error}
        </div>
      )}

      {loading && listings.length === 0 ? (
        <div className="bg-white rounded-3xl border border-forest-50">
          <EmptyState icon="⏳" title="Loading products..." subtitle="" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-3xl border border-forest-50">
          <EmptyState
            icon="🥜"
            title="No products found"
            subtitle="Try a different filter, or add a new product post."
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence>
            {filtered.map((listing) => (
              <ListingCard
                key={listing.id}
                image={listing.image}
                verified={listing.verified}
                status={listing.status}
                title={listing.name}
                subtitle={listing.nameEn}
                priceLabel={`₹${listing.price.toLocaleString("en-IN")} / ${listing.unit.toLowerCase()}`}
                rating={listing.rating}
                postedBy={listing.postedBy}
                meta={[
                  { icon: Package, text: `Available ${listing.quantity} ${listing.unit}` },
                  { icon: User, text: listing.sellerName },
                  { icon: MapPin, text: listing.location },
                ]}
                onEdit={() => openEdit(listing)}
                onDelete={() => setDeleteTarget(listing)}
                onApprove={() => handleApprove(listing)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {pagination?.hasNextPage && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => fetchListings(page + 1, true)}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl border border-forest-100 bg-white text-sm font-semibold text-ink hover:bg-cream disabled:opacity-60"
          >
            {loading ? "Loading..." : `Load more (page ${page + 1} of ${pagination.totalPages})`}
          </button>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? "Edit product post" : "Add product post"}
        subtitle="Shown to farmers in the Trade tab"
      >
        <form onSubmit={handleSave}>
          <FormField label="Photo">
            <PhotoUrlList
              photos={form.image ? [form.image] : []}
              onChange={(photos) => setForm((f) => ({ ...f, image: photos[0] || "" }))}
              max={1}
            />
          </FormField>

          <FormField label="Product name (Gujarati)" required>
            <input
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="દા.ત., તાજા મગફળી"
              className={inputClass}
            />
          </FormField>

          <FormField label="Product name (English)" required>
            <input
              value={form.nameEn}
              onChange={(e) => setForm((f) => ({ ...f, nameEn: e.target.value }))}
              placeholder="e.g., Fresh Groundnuts Premium Quality"
              className={inputClass}
            />
          </FormField>

          <FormField label="Type">
            <select
              value={form.categoryId}
              onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}
              className={inputClass}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.icon} {c.nameEn}
                </option>
              ))}
            </select>
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Price (₹)" required>
              <input
                type="number"
                min="0"
                value={form.price}
                onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                placeholder="0.00"
                className={inputClass}
              />
            </FormField>
            <FormField label="Quantity" required>
              <input
                type="number"
                min="0"
                value={form.quantity}
                onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))}
                placeholder="100"
                className={inputClass}
              />
            </FormField>
          </div>

          <FormField label="Unit">
            <div className="grid grid-cols-4 gap-2">
              {units.map((u) => (
                <button
                  type="button"
                  key={u}
                  onClick={() => setForm((f) => ({ ...f, unit: u }))}
                  className={`rounded-xl border py-2 text-sm font-semibold transition-colors ${
                    form.unit === u
                      ? "border-forest-500 bg-forest-50 text-forest-700"
                      : "border-forest-100 text-ink hover:bg-cream"
                  }`}
                >
                  {unitLabel[u]}
                </button>
              ))}
            </div>
          </FormField>

          <FormField label="Seller name">
            <input
              value={form.sellerName}
              onChange={(e) => setForm((f) => ({ ...f, sellerName: e.target.value }))}
              placeholder="e.g., રમેશભાઈ પટેલ"
              className={inputClass}
            />
          </FormField>

          <div className="grid grid-cols-2 gap-3">
            <FormField label="Location">
              <input
                value={form.location}
                onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                placeholder="Ex: Ahmedabad, Gujarat"
                className={inputClass}
              />
            </FormField>
            <FormField label="Phone number">
              <input
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="98765 43210"
                className={inputClass}
              />
            </FormField>
          </div>

          <FormField label="Status">
            <select
              value={form.status}
              onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
              className={inputClass}
            >
              <option value="active">Active — visible in app</option>
              <option value="pending">Pending review</option>
              <option value="rejected">Rejected</option>
            </select>
          </FormField>

          <div className="flex items-center justify-between bg-cream/60 rounded-xl px-4 py-3 mb-5 mt-1">
            <div className="flex items-center gap-2">
              <BadgeCheck size={16} className="text-forest-600" />
              <div>
                <p className="text-sm font-semibold text-ink">Verified seller</p>
                <p className="text-xs text-mute">Shows a green "checked" badge on the card</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setForm((f) => ({ ...f, verified: !f.verified }))}
              className={`relative w-12 h-7 rounded-full transition-colors shrink-0 ${
                form.verified ? "bg-forest-500" : "bg-forest-100"
              }`}
            >
              <span
                className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-all ${
                  form.verified ? "left-6" : "left-1"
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
              {editing ? "Save changes" : "Publish to app"}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete this product?"
        message={
          deleteTarget
            ? `"${deleteTarget.name}" will be removed from the Trade tab. This can't be undone.`
            : ""
        }
        onConfirm={handleDeleteConfirmed}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
