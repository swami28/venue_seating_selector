import React from "react";
import { PRICE_TIERS } from "../../data/venueData";
import styles from "./PriceLegend.module.css";

export default function PriceLegend({ selectedTier, onSelectTier }) {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.heading}>Price Tiers</h3>
      <div className={styles.grid}>
        {Object.values(PRICE_TIERS).map((tier) => (
          <button
            key={tier.id}
            className={`${styles.card} ${selectedTier === tier.id ? styles.active : ""}`}
            style={{
              "--tier-color": tier.color,
              "--tier-bg": tier.bgColor,
              "--tier-border": tier.borderColor,
            }}
            onClick={() => onSelectTier(tier.id === selectedTier ? null : tier.id)}
            aria-pressed={selectedTier === tier.id}
          >
            <span className={styles.dot} style={{ background: tier.color }} />
            <div className={styles.info}>
              <span className={styles.label}>{tier.label}</span>
              <span className={styles.desc}>{tier.description}</span>
            </div>
            <span className={styles.price}>${tier.price}</span>
          </button>
        ))}
      </div>

      {/* Seat status legend */}
      <div className={styles.statusLegend}>
        <span className={styles.statusItem}>
          <span className={`${styles.statusDot} ${styles.available}`} /> Available
        </span>
        <span className={styles.statusItem}>
          <span className={`${styles.statusDot} ${styles.selected}`} /> Selected
        </span>
        <span className={styles.statusItem}>
          <span className={`${styles.statusDot} ${styles.reserved}`} /> Reserved
        </span>
        <span className={styles.statusItem}>
          <span className={`${styles.statusDot} ${styles.sold}`} /> Sold
        </span>
      </div>
    </div>
  );
}
