import { useState, useCallback } from "react";

export function useCart() {
  const [cart, setCart] = useState([]);

  const addSeat = useCallback((seat) => {
    setCart((prev) => {
      if (prev.find((s) => s.id === seat.id)) return prev; // already in cart
      return [...prev, seat];
    });
  }, []);

  const removeSeat = useCallback((seatId) => {
    setCart((prev) => prev.filter((s) => s.id !== seatId));
  }, []);

  const toggleSeat = useCallback((seat) => {
    setCart((prev) => {
      const exists = prev.find((s) => s.id === seat.id);
      if (exists) return prev.filter((s) => s.id !== seat.id);
      // Max 10 seats per booking
      if (prev.length >= 10) return prev;
      return [...prev, seat];
    });
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const isInCart = useCallback(
    (seatId) => cart.some((s) => s.id === seatId),
    [cart]
  );

  const total = cart.reduce((sum, s) => sum + s.price, 0);
  const serviceFee = Math.round(total * 0.12);
  const grandTotal = total + serviceFee;

  return {
    cart,
    addSeat,
    removeSeat,
    toggleSeat,
    clearCart,
    isInCart,
    total,
    serviceFee,
    grandTotal,
  };
}
