import React, { useMemo, useState } from "react";
import { generateSeats, PRICE_TIERS } from "../../data/venueData";
import styles from "./SeatGrid.module.css";

const SEAT_STATUS_CLASS = {
  available: styles.available,
  sold:      styles.sold,
  reserved:  styles.reserved,
};

export default function SeatGrid({ section, isInCart, onToggleSeat }) {
  const [hoveredSeat, setHoveredSeat] = useState(null);

  // Generate stable seats per section (memoised by section id)
  const seats = useMemo(() => {
    if (!section) return [];
    return generateSeats(section);
  }, [section?.id]); // eslint-disable-line

  const tier = section ? PRICE_TIERS[section.tier] : null;

  // Group by row
  const rows = useMemo(() => {
    const map = {};
    seats.forEach((seat) => {
      if (!map[seat.row]) map[seat.row] = [];
      map[seat.row].push(seat);
    });
    return map;
  }, [seats]);

  const rowLabels = Object.keys(rows).sort();

  if (!section) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>🗺️</div>
        <h3 className={styles.emptyTitle}>Select a Section</h3>
        <p className={styles.emptyText}>
          Click any section on the venue map to browse available seats.
        </p>
      </div>
    );
  }

  const availableCount = seats.filter((s) => s.status === "available").length;
  const selectedCount  = seats.filter((s) => isInCart(s.id)).length;

  return (
    <div className={styles.wrapper}>
      {/* Section header */}
      <div className={styles.header} style={{ borderColor: tier.borderColor }}>
        <div className={styles.headerLeft}>
          <span
            className={styles.tierBadge}
            style={{ background: tier.color }}
          >
            {tier.label}
          </span>
          <div>
            <h3 className={styles.sectionName}>{section.label} Section</h3>
            <p className={styles.sectionMeta}>
              {availableCount} available · {selectedCount} selected ·{" "}
              {section.rows} rows × {section.seatsPerRow} seats
            </p>
          </div>
        </div>
        <div
          className={styles.priceTag}
          style={{ color: tier.textColor, background: tier.bgColor, borderColor: tier.borderColor }}
        >
          ${tier.price}
          <span className={styles.perSeat}>/seat</span>
        </div>
      </div>

      {/* Stage indicator */}
      <div className={styles.stageIndicator}>
        <div className={styles.stageLine} />
        <span className={styles.stageLabel}>◀ STAGE DIRECTION ▶</span>
        <div className={styles.stageLine} />
      </div>

      {/* Seat grid */}
      <div className={styles.gridScroller}>
        <div className={styles.grid}>
          {rowLabels.map((rowLabel) => (
            <div key={rowLabel} className={styles.row}>
              <span className={styles.rowLabel}>{rowLabel}</span>
              <div className={styles.seats}>
                {rows[rowLabel].map((seat) => {
                  const inCart   = isInCart(seat.id);
                  const isSold   = seat.status === "sold";
                  const isReserved = seat.status === "reserved";
                  const disabled = isSold || isReserved;

                  return (
                    <button
                      key={seat.id}
                      className={`${styles.seat} ${
                        inCart
                          ? styles.inCart
                          : SEAT_STATUS_CLASS[seat.status] || styles.available
                      } ${hoveredSeat === seat.id && !disabled ? styles.hovered : ""}`}
                      disabled={disabled}
                      onClick={() => !disabled && onToggleSeat(seat)}
                      onMouseEnter={() => setHoveredSeat(seat.id)}
                      onMouseLeave={() => setHoveredSeat(null)}
                      aria-label={`Row ${seat.row} Seat ${seat.number} — ${
                        inCart ? "in cart" : seat.status
                      } — $${seat.price}`}
                      title={`${seat.row}${seat.number} · $${seat.price} · ${
                        inCart ? "In Cart" : seat.status
                      }`}
                      style={
                        inCart
                          ? { "--seat-color": tier.color }
                          : {}
                      }
                    >
                      <span className={styles.seatNum}>{seat.number}</span>
                    </button>
                  );
                })}
              </div>
              <span className={styles.rowLabel}>{rowLabel}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hover tooltip */}
      {hoveredSeat && (() => {
        const seat = seats.find((s) => s.id === hoveredSeat);
        if (!seat) return null;
        const inCart = isInCart(seat.id);
        return (
          <div className={styles.floatingTip}>
            <strong>Row {seat.row} · Seat {seat.number}</strong>
            <span
              className={styles.tipStatus}
              style={{
                color: inCart ? "#3b82f6"
                  : seat.status === "available" ? "#22c55e"
                  : seat.status === "reserved" ? "#f59e0b"
                  : "#ef4444",
              }}
            >
              {inCart ? "✓ In Cart" : seat.status.charAt(0).toUpperCase() + seat.status.slice(1)}
            </span>
            <span className={styles.tipPrice}>${seat.price}</span>
          </div>
        );
      })()}
    </div>
  );
}
