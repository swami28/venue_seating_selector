# 🎭 VenueSelect — Seat Booking App

A fully interactive venue seating selector built with **React**, **Vite**, and **CSS Modules**.

## ✨ Features

- 🗺️ **Interactive SVG Venue Map** — Click any section to explore its seats
- 🪑 **Live Seat Grid** — Rows and seats with real-time availability states (Available / Selected / Reserved / Sold)
- 💰 **4 Price Tiers** — Platinum, Gold, Silver, Bronze with colour-coded sections
- 🔍 **Tier Filter** — Click a price tier to highlight matching sections on the map
- 🛒 **Cart Summary** — Grouped by tier, with subtotal, 12% service fee, and grand total
- ✅ **Checkout Flow** — Animated booking confirmation screen
- 📱 **Responsive** — 3-column desktop → 2-column tablet → 1-column mobile

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🗂️ Project Structure

```
src/
├── components/
│   ├── SectionMap/
│   │   ├── SectionMap.jsx        # SVG venue map with hover/click
│   │   └── SectionMap.module.css
│   ├── SeatGrid/
│   │   ├── SeatGrid.jsx          # Seat grid per selected section
│   │   └── SeatGrid.module.css
│   ├── CartSummary/
│   │   ├── CartSummary.jsx       # Cart with price breakdown & checkout
│   │   └── CartSummary.module.css
│   └── PriceLegend/
│       ├── PriceLegend.jsx       # Tier filter + seat status legend
│       └── PriceLegend.module.css
├── data/
│   └── venueData.js              # Sections, price tiers, seat generator
├── hooks/
│   └── useCart.js                # Cart state management hook
├── App.jsx                       # Root layout & state
├── App.module.css
└── index.css                     # Global reset
```

## 🛠️ Tech Stack

| Tool | Version |
|------|---------|
| React | 19 |
| Vite | 7 |
| CSS Modules | (built-in) |
| JavaScript | ES2022 |

## 📋 Usage

1. **Browse sections** on the SVG map — hover to preview, click to select
2. **Filter by tier** using the Price Tiers panel on the left
3. **Click seats** in the grid to add/remove from cart (max 10)
4. **Review your cart** in the right panel and hit **Confirm Booking**

## 📄 License

MIT
