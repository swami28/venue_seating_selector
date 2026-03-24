// ─── Price Tiers ────────────────────────────────────────────────────────────
export const PRICE_TIERS = {
  platinum: {
    id: "platinum",
    label: "Platinum",
    price: 299,
    color: "#a855f7",      // purple-500
    bgColor: "#faf5ff",
    borderColor: "#d8b4fe",
    textColor: "#7e22ce",
    description: "Front-row VIP experience",
  },
  gold: {
    id: "gold",
    label: "Gold",
    price: 199,
    color: "#f59e0b",      // amber-500
    bgColor: "#fffbeb",
    borderColor: "#fcd34d",
    textColor: "#b45309",
    description: "Premium centre view",
  },
  silver: {
    id: "silver",
    label: "Silver",
    price: 129,
    color: "#6366f1",      // indigo-500
    bgColor: "#eef2ff",
    borderColor: "#a5b4fc",
    textColor: "#4338ca",
    description: "Great mid-range seats",
  },
  bronze: {
    id: "bronze",
    label: "Bronze",
    price: 79,
    color: "#22c55e",      // green-500
    bgColor: "#f0fdf4",
    borderColor: "#86efac",
    textColor: "#15803d",
    description: "Side & upper sections",
  },
};

// ─── Sections ────────────────────────────────────────────────────────────────
export const SECTIONS = [
  // ── FLOOR / STANDING ──
  {
    id: "floor",
    label: "Floor",
    tier: "platinum",
    rows: 4,
    seatsPerRow: 10,
    svgPath: "M 180 210 L 320 210 L 320 280 L 180 280 Z",
    svgLabel: { x: 250, y: 248 },
    available: true,
  },

  // ── FRONT SECTIONS (A-tier) ──
  {
    id: "A-left",
    label: "A-Left",
    tier: "gold",
    rows: 5,
    seatsPerRow: 8,
    svgPath: "M 80 190 L 180 190 L 180 280 L 80 300 Z",
    svgLabel: { x: 128, y: 242 },
    available: true,
  },
  {
    id: "A-center",
    label: "A-Center",
    tier: "gold",
    rows: 5,
    seatsPerRow: 14,
    svgPath: "M 180 140 L 320 140 L 320 210 L 180 210 Z",
    svgLabel: { x: 250, y: 177 },
    available: true,
  },
  {
    id: "A-right",
    label: "A-Right",
    tier: "gold",
    rows: 5,
    seatsPerRow: 8,
    svgPath: "M 320 190 L 420 190 L 420 300 L 320 280 Z",
    svgLabel: { x: 370, y: 242 },
    available: true,
  },

  // ── MID SECTIONS (B-tier) ──
  {
    id: "B-left",
    label: "B-Left",
    tier: "silver",
    rows: 6,
    seatsPerRow: 9,
    svgPath: "M 30 170 L 80 170 L 80 300 L 30 320 Z",
    svgLabel: { x: 55, y: 242 },
    available: true,
  },
  {
    id: "B-center",
    label: "B-Center",
    tier: "silver",
    rows: 6,
    seatsPerRow: 16,
    svgPath: "M 180 80 L 320 80 L 320 140 L 180 140 Z",
    svgLabel: { x: 250, y: 112 },
    available: true,
  },
  {
    id: "B-right",
    label: "B-Right",
    tier: "silver",
    rows: 6,
    seatsPerRow: 9,
    svgPath: "M 420 170 L 470 170 L 470 320 L 420 300 Z",
    svgLabel: { x: 445, y: 242 },
    available: true,
  },

  // ── UPPER / REAR SECTIONS (C-tier) ──
  {
    id: "C-left",
    label: "C-Left",
    tier: "bronze",
    rows: 7,
    seatsPerRow: 10,
    svgPath: "M 30 320 L 80 300 L 100 380 L 30 380 Z",
    svgLabel: { x: 60, y: 345 },
    available: true,
  },
  {
    id: "C-center",
    label: "C-Rear",
    tier: "bronze",
    rows: 7,
    seatsPerRow: 18,
    svgPath: "M 100 380 L 400 380 L 420 430 L 80 430 Z",
    svgLabel: { x: 250, y: 407 },
    available: true,
  },
  {
    id: "C-right",
    label: "C-Right",
    tier: "bronze",
    rows: 7,
    seatsPerRow: 10,
    svgPath: "M 420 300 L 470 320 L 470 380 L 400 380 Z",
    svgLabel: { x: 440, y: 345 },
    available: true,
  },
];

// ─── Generate seats for a section ───────────────────────────────────────────
export function generateSeats(section) {
  const seats = [];
  // Randomly mark ~20% of seats as already sold
  for (let row = 0; row < section.rows; row++) {
    const rowLabel = String.fromCharCode(65 + row); // A, B, C …
    for (let num = 1; num <= section.seatsPerRow; num++) {
      const rand = Math.random();
      seats.push({
        id: `${section.id}-${rowLabel}${num}`,
        sectionId: section.id,
        row: rowLabel,
        number: num,
        status: rand < 0.18 ? "sold" : rand < 0.22 ? "reserved" : "available",
        tier: section.tier,
        price: PRICE_TIERS[section.tier].price,
      });
    }
  }
  return seats;
}
