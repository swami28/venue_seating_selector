import React, { useState } from "react";
import SectionMap   from "./components/SectionMap/SectionMap";
import SeatGrid     from "./components/SeatGrid/SeatGrid";
import CartSummary  from "./components/CartSummary/CartSummary";
import PriceLegend  from "./components/PriceLegend/PriceLegend";
import { useCart }  from "./hooks/useCart";
import styles       from "./App.module.css";

export default function App() {
  const [selectedSection, setSelectedSection] = useState(null);
  const [filterTier, setFilterTier]           = useState(null);

  const {
    cart,
    toggleSeat,
    removeSeat,
    clearCart,
    isInCart,
    total,
    serviceFee,
    grandTotal,
  } = useCart();

  return (
    <div className={styles.app}>
      {/* ── Top Bar ── */}
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🎭</span>
            <span className={styles.logoText}>VenueSelect</span>
          </div>
          <div className={styles.eventInfo}>
            <span className={styles.eventName}>The Grand Symphony</span>
            <span className={styles.eventMeta}>Sat, Aug 16 · 7:30 PM · Grand Arena</span>
          </div>
          <div className={styles.cartBubble}>
            <span className={styles.cartIcon}>🛒</span>
            <span className={styles.cartCount}>{cart.length}</span>
            <span className={styles.cartTotal}>${grandTotal.toLocaleString()}</span>
          </div>
        </div>
      </header>

      {/* ── Main Layout ── */}
      <main className={styles.main}>
        {/* Left column: Map + Price Legend */}
        <aside className={styles.leftCol}>
          <SectionMap
            selectedSection={selectedSection}
            onSelectSection={setSelectedSection}
            filterTier={filterTier}
          />
          <PriceLegend
            selectedTier={filterTier}
            onSelectTier={setFilterTier}
          />
        </aside>

        {/* Center column: Seat Grid */}
        <section className={styles.centerCol}>
          <SeatGrid
            section={selectedSection}
            isInCart={isInCart}
            onToggleSeat={toggleSeat}
          />

          {/* Quick stats bar */}
          {selectedSection && (
            <div className={styles.statsBar}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>{cart.length}</span>
                <span className={styles.statLabel}>Selected</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <span className={styles.statValue}>{10 - cart.length}</span>
                <span className={styles.statLabel}>Remaining</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.statItem}>
                <span className={styles.statValue}>${grandTotal.toLocaleString()}</span>
                <span className={styles.statLabel}>Total (incl. fees)</span>
              </div>
            </div>
          )}
        </section>

        {/* Right column: Cart */}
        <aside className={styles.rightCol}>
          <CartSummary
            cart={cart}
            total={total}
            serviceFee={serviceFee}
            grandTotal={grandTotal}
            onRemoveSeat={removeSeat}
            onClearCart={clearCart}
          />
        </aside>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>© 2025 VenueSelect · Secure checkout · All prices in USD</p>
      </footer>
    </div>
  );
}
