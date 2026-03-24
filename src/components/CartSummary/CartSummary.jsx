import React, { useState } from "react";
import { PRICE_TIERS } from "../../data/venueData";
import styles from "./CartSummary.module.css";

export default function CartSummary({
  cart,
  total,
  serviceFee,
  grandTotal,
  onRemoveSeat,
  onClearCart,
}) {
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [isAnimating, setIsAnimating]   = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
      setCheckoutDone(true);
    }, 1200);
  };

  const handleReset = () => {
    setCheckoutDone(false);
    onClearCart();
  };

  // Group cart items by tier for display
  const byTier = cart.reduce((acc, seat) => {
    const key = seat.tier;
    if (!acc[key]) acc[key] = [];
    acc[key].push(seat);
    return acc;
  }, {});

  if (checkoutDone) {
    return (
      <div className={styles.successCard}>
        <div className={styles.successIcon}>🎉</div>
        <h3 className={styles.successTitle}>Booking Confirmed!</h3>
        <p className={styles.successText}>
          Your {cart.length === 0 ? "seats have" : `${cart.length} seat${cart.length > 1 ? "s" : ""} have`} been
          booked. A confirmation email will be sent shortly.
        </p>
        <div className={styles.successAmount}>${grandTotal.toLocaleString()}</div>
        <p className={styles.successAmountLabel}>Total charged</p>
        <button className={styles.resetBtn} onClick={handleReset}>
          Book More Seats
        </button>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h3 className={styles.title}>🛒 Cart Summary</h3>
        {cart.length > 0 && (
          <button className={styles.clearAllBtn} onClick={onClearCart}>
            Clear all
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className={styles.emptyCart}>
          <span className={styles.emptyCartIcon}>🪑</span>
          <p>No seats selected yet.</p>
          <p className={styles.emptyCartHint}>Select a section, then click seats to add them.</p>
        </div>
      ) : (
        <>
          {/* Seats list grouped by tier */}
          <div className={styles.seatList}>
            {Object.entries(byTier).map(([tierId, seats]) => {
              const tier = PRICE_TIERS[tierId];
              return (
                <div key={tierId} className={styles.tierGroup}>
                  <div
                    className={styles.tierGroupHeader}
                    style={{ color: tier.textColor, background: tier.bgColor }}
                  >
                    <span
                      className={styles.tierDot}
                      style={{ background: tier.color }}
                    />
                    {tier.label} — ${tier.price}/seat
                  </div>
                  {seats.map((seat) => (
                    <div key={seat.id} className={styles.seatRow}>
                      <div className={styles.seatInfo}>
                        <span className={styles.seatId}>
                          {seat.sectionId} · Row {seat.row} · #{seat.number}
                        </span>
                      </div>
                      <span className={styles.seatPrice}>${seat.price}</span>
                      <button
                        className={styles.removeBtn}
                        onClick={() => onRemoveSeat(seat.id)}
                        aria-label={`Remove seat ${seat.id}`}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* Price breakdown */}
          <div className={styles.breakdown}>
            <div className={styles.breakdownRow}>
              <span>Subtotal ({cart.length} seat{cart.length > 1 ? "s" : ""})</span>
              <span>${total.toLocaleString()}</span>
            </div>
            <div className={styles.breakdownRow}>
              <span>Service fee (12%)</span>
              <span>${serviceFee.toLocaleString()}</span>
            </div>
            <div className={`${styles.breakdownRow} ${styles.grandTotal}`}>
              <span>Total</span>
              <span>${grandTotal.toLocaleString()}</span>
            </div>
          </div>

          {/* Max seats warning */}
          {cart.length >= 10 && (
            <div className={styles.maxWarning}>
              ⚠️ Maximum 10 seats per booking reached.
            </div>
          )}

          {/* Checkout button */}
          <button
            className={`${styles.checkoutBtn} ${isAnimating ? styles.loading : ""}`}
            onClick={handleCheckout}
            disabled={isAnimating}
          >
            {isAnimating ? (
              <span className={styles.spinner} />
            ) : (
              <>
                <span>Confirm Booking</span>
                <span className={styles.checkoutArrow}>→</span>
              </>
            )}
          </button>
        </>
      )}
    </div>
  );
}
