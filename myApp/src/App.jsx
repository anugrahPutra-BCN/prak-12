import { useState } from "react";

const recipes = [
  {
    id: 1,
    name: "Nasi Goreng Spesial",
    category: "Main Course",
    origin: "Indonesia",
    time: "20 menit",
    rating: 4.8,
    calories: 520,
    img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80",
    desc: "Nasi goreng dengan bumbu rempah khas Indonesia, dilengkapi telur mata sapi, ayam suwir, dan kerupuk krispy yang menggugah selera.",
    ingredients: ["Nasi", "Telur", "Ayam", "Kecap", "Bawang"],
  },
  {
    id: 2,
    name: "Mie Ayam Bakso",
    category: "Noodle",
    origin: "Jawa Tengah",
    time: "30 menit",
    rating: 4.6,
    calories: 430,
    img: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400&q=80",
    desc: "Mie kenyal dengan topping ayam berbumbu, bakso sapi jumbo, pangsit goreng, dan kuah kaldu gurih yang kaya rasa.",
    ingredients: ["Mie", "Ayam", "Bakso", "Pangsit", "Kaldu"],
  },
  {
    id: 3,
    name: "Sate Ayam Madura",
    category: "Grilled",
    origin: "Madura",
    time: "45 menit",
    rating: 4.9,
    calories: 380,
    img: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=400&q=80",
    desc: "Sate ayam pilihan dengan bumbu kacang khas Madura yang legit, disajikan dengan lontong, bawang merah, dan kecap manis.",
    ingredients: ["Ayam", "Bumbu Kacang", "Kecap", "Lontong", "Bawang"],
  },
  {
    id: 4,
    name: "Es Teler Segar",
    category: "Dessert",
    origin: "Jakarta",
    time: "15 menit",
    rating: 4.7,
    calories: 210,
    img: "https://images.unsplash.com/photo-1488477181228-c2b29a9b4a88?w=400&q=80",
    desc: "Minuman segar berisi alpukat, kelapa muda, nangka, kolang-kaling, dengan santan manis dan sirup merah yang menyegarkan.",
    ingredients: ["Alpukat", "Kelapa", "Nangka", "Santan", "Sirup"],
  },
];

const categoryColors = {
  "Main Course": { bg: "#fef3c7", color: "#d97706" },
  Noodle: { bg: "#dbeafe", color: "#2563eb" },
  Grilled: { bg: "#fee2e2", color: "#dc2626" },
  Dessert: { bg: "#fce7f3", color: "#db2777" },
};

export default function App() {
  const [selected, setSelected] = useState(null);
  const [saved, setSaved] = useState({});
  const [filter, setFilter] = useState("Semua");

  const categories = ["Semua", "Main Course", "Noodle", "Grilled", "Dessert"];

  const filtered =
    filter === "Semua" ? recipes : recipes.filter((r) => r.category === filter);

  const toggleSave = (id) =>
    setSaved((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div style={s.page}>
      {/* NAVBAR */}
      <div style={s.navbar}>
        <div style={s.navLeft}>
          <h1 style={s.logo}>🍽️ ResepKu</h1>
          <p style={s.tagline}>Masak Enak, Hidup Sehat</p>
        </div>
        <div style={s.navRight}>
          <span style={s.navBadge}>🔥 {recipes.length} Resep</span>
        </div>
      </div>

      {/* HERO */}
      <div style={s.hero}>
        <div style={s.heroOverlay}>
          <h2 style={s.heroTitle}>Temukan Resep Favoritmu</h2>
          <p style={s.heroSub}>
            Dari masakan tradisional hingga modern, semua ada di sini!
          </p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80"
          alt="hero food"
          style={s.heroImg}
        />
      </div>

      {/* FILTER */}
      <div style={s.filterWrap}>
        {categories.map((c) => (
          <button
            key={c}
            style={{
              ...s.filterBtn,
              background: filter === c ? "#f97316" : "#fff",
              color: filter === c ? "#fff" : "#374151",
              boxShadow:
                filter === c ? "0 4px 12px rgba(249,115,22,0.4)" : "none",
            }}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {/* GRID CARDS */}
      <div style={s.grid}>
        {filtered.map((r) => (
          <div key={r.id} style={s.card}>
            {/* Image */}
            <div style={s.imgWrap}>
              <img src={r.img} alt={r.name} style={s.cardImg} />
              <div style={s.timeTag}>⏱ {r.time}</div>
              <button
                style={{
                  ...s.saveBtn,
                  color: saved[r.id] ? "#f97316" : "#9ca3af",
                }}
                onClick={() => toggleSave(r.id)}
              >
                {saved[r.id] ? "🔖" : "🏷️"}
              </button>
            </div>

            {/* Content */}
            <div style={s.cardBody}>
              <div style={s.catRow}>
                <span
                  style={{
                    ...s.catBadge,
                    background: categoryColors[r.category]?.bg,
                    color: categoryColors[r.category]?.color,
                  }}
                >
                  {r.category}
                </span>
                <span style={s.origin}>📍 {r.origin}</span>
              </div>

              <h2 style={s.cardTitle}>{r.name}</h2>
              <p style={s.cardDesc}>{r.desc}</p>

              {/* Ingredients */}
              <div style={s.ingRow}>
                {r.ingredients.map((ing) => (
                  <span key={ing} style={s.ingTag}>
                    {ing}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div style={s.statsRow}>
                <div style={s.statItem}>
                  <h3 style={s.statVal}>⭐ {r.rating}</h3>
                  <p style={s.statLbl}>Rating</p>
                </div>
                <div style={s.statDivider} />
                <div style={s.statItem}>
                  <h3 style={s.statVal}>🔥 {r.calories}</h3>
                  <p style={s.statLbl}>Kalori</p>
                </div>
              </div>

              <button style={s.detailBtn} onClick={() => setSelected(r)}>
                Lihat Resep Lengkap →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div style={s.overlay} onClick={() => setSelected(null)}>
          <div style={s.modal} onClick={(e) => e.stopPropagation()}>
            <img
              src={selected.img}
              alt={selected.name}
              style={s.modalImg}
            />
            <div style={s.modalBody}>
              <div style={s.catRow}>
                <span
                  style={{
                    ...s.catBadge,
                    background: categoryColors[selected.category]?.bg,
                    color: categoryColors[selected.category]?.color,
                  }}
                >
                  {selected.category}
                </span>
                <span style={s.origin}>📍 {selected.origin}</span>
              </div>
              <h2 style={s.modalTitle}>{selected.name}</h2>
              <p style={s.modalDesc}>{selected.desc}</p>

              <h3 style={s.modalSubtitle}>🥘 Bahan-bahan:</h3>
              <div style={s.ingRow}>
                {selected.ingredients.map((ing) => (
                  <span key={ing} style={s.ingTag}>
                    {ing}
                  </span>
                ))}
              </div>

              <div style={s.statsRow}>
                <div style={s.statItem}>
                  <h3 style={s.statVal}>⭐ {selected.rating}</h3>
                  <p style={s.statLbl}>Rating</p>
                </div>
                <div style={s.statDivider} />
                <div style={s.statItem}>
                  <h3 style={s.statVal}>⏱ {selected.time}</h3>
                  <p style={s.statLbl}>Waktu</p>
                </div>
                <div style={s.statDivider} />
                <div style={s.statItem}>
                  <h3 style={s.statVal}>🔥 {selected.calories}</h3>
                  <p style={s.statLbl}>Kalori</p>
                </div>
              </div>

              <button style={s.closeBtn} onClick={() => setSelected(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <div style={s.footer}>
        <h3 style={s.footerTitle}>🍽️ ResepKu</h3>
        <p style={s.footerText}>
          © 2025 ResepKu · Dibuat dengan ❤️ untuk pecinta kuliner Indonesia
        </p>
      </div>
    </div>
  );
}

const s = {
  page: {
    minHeight: "100vh",
    background: "#fafaf9",
    fontFamily: "'Segoe UI', sans-serif",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px 40px",
    background: "#fff",
    borderBottom: "2px solid #fed7aa",
    position: "sticky",
    top: 0,
    zIndex: 100,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
  },
  navLeft: {},
  logo: {
    fontSize: "1.6rem",
    fontWeight: 800,
    color: "#f97316",
    margin: 0,
  },
  tagline: {
    color: "#9ca3af",
    fontSize: "0.75rem",
    margin: 0,
  },
  navRight: {},
  navBadge: {
    background: "#fff7ed",
    color: "#f97316",
    border: "1px solid #fed7aa",
    borderRadius: "20px",
    padding: "6px 14px",
    fontSize: "0.85rem",
    fontWeight: 600,
  },
  hero: {
    position: "relative",
    height: "320px",
    overflow: "hidden",
  },
  heroImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  heroOverlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(135deg, rgba(249,115,22,0.85), rgba(220,38,38,0.7))",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  heroTitle: {
    color: "#fff",
    fontSize: "2.4rem",
    fontWeight: 800,
    margin: "0 0 10px",
    textAlign: "center",
    textShadow: "0 2px 8px rgba(0,0,0,0.3)",
  },
  heroSub: {
    color: "rgba(255,255,255,0.9)",
    fontSize: "1rem",
    margin: 0,
    textAlign: "center",
  },
  filterWrap: {
    display: "flex",
    gap: "10px",
    justifyContent: "center",
    flexWrap: "wrap",
    padding: "28px 20px",
  },
  filterBtn: {
    border: "1px solid #e5e7eb",
    borderRadius: "25px",
    padding: "8px 20px",
    fontSize: "0.9rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
    justifyContent: "center",
    padding: "0 24px 40px",
  },
  card: {
    background: "#fff",
    borderRadius: "20px",
    width: "300px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    overflow: "hidden",
    border: "1px solid #f3f4f6",
  },
  imgWrap: {
    position: "relative",
    height: "190px",
  },
  cardImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  timeTag: {
    position: "absolute",
    bottom: 10,
    left: 10,
    background: "rgba(0,0,0,0.65)",
    color: "#fff",
    borderRadius: "20px",
    padding: "4px 10px",
    fontSize: "0.78rem",
    fontWeight: 600,
  },
  saveBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    background: "#fff",
    border: "none",
    borderRadius: "50%",
    width: 36,
    height: 36,
    fontSize: "1rem",
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  cardBody: { padding: "20px" },
  catRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "10px",
  },
  catBadge: {
    borderRadius: "20px",
    padding: "3px 10px",
    fontSize: "0.75rem",
    fontWeight: 700,
  },
  origin: { color: "#9ca3af", fontSize: "0.78rem" },
  cardTitle: {
    color: "#111827",
    fontSize: "1.15rem",
    fontWeight: 700,
    margin: "0 0 8px",
  },
  cardDesc: {
    color: "#6b7280",
    fontSize: "0.85rem",
    lineHeight: 1.6,
    margin: "0 0 12px",
  },
  ingRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "6px",
    marginBottom: "14px",
  },
  ingTag: {
    background: "#fff7ed",
    color: "#f97316",
    border: "1px solid #fed7aa",
    borderRadius: "12px",
    padding: "3px 10px",
    fontSize: "0.75rem",
    fontWeight: 600,
  },
  statsRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    background: "#fafaf9",
    borderRadius: "12px",
    padding: "10px",
    marginBottom: "14px",
  },
  statItem: { textAlign: "center" },
  statVal: {
    color: "#111827",
    fontSize: "1rem",
    fontWeight: 700,
    margin: 0,
  },
  statLbl: { color: "#9ca3af", fontSize: "0.72rem", margin: 0 },
  statDivider: { width: 1, height: 28, background: "#e5e7eb" },
  detailBtn: {
    width: "100%",
    background: "linear-gradient(135deg, #f97316, #ef4444)",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    padding: "10px",
    fontWeight: 700,
    fontSize: "0.9rem",
    cursor: "pointer",
  },
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    backdropFilter: "blur(4px)",
  },
  modal: {
    background: "#fff",
    borderRadius: "24px",
    width: "420px",
    maxWidth: "92vw",
    maxHeight: "90vh",
    overflow: "auto",
    boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
  },
  modalImg: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
    display: "block",
  },
  modalBody: { padding: "24px" },
  modalTitle: {
    color: "#111827",
    fontSize: "1.4rem",
    fontWeight: 800,
    margin: "8px 0",
  },
  modalDesc: {
    color: "#6b7280",
    fontSize: "0.9rem",
    lineHeight: 1.7,
    margin: "0 0 16px",
  },
  modalSubtitle: {
    color: "#374151",
    fontSize: "1rem",
    fontWeight: 700,
    margin: "0 0 10px",
  },
  closeBtn: {
    width: "100%",
    background: "#f3f4f6",
    color: "#374151",
    border: "none",
    borderRadius: "12px",
    padding: "12px",
    fontWeight: 700,
    fontSize: "0.95rem",
    cursor: "pointer",
    marginTop: "16px",
  },
  footer: {
    textAlign: "center",
    padding: "32px 20px",
    background: "#fff",
    borderTop: "2px solid #fed7aa",
  },
  footerTitle: {
    color: "#f97316",
    fontSize: "1.3rem",
    fontWeight: 800,
    margin: "0 0 6px",
  },
  footerText: { color: "#9ca3af", fontSize: "0.85rem", margin: 0 },
};