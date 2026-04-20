"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

const CART_STORAGE_KEY = "nico-halal-cart";

const CartContext = createContext(null);

function parseAmount(value) {
  const normalized = String(value ?? "").replace(/[^0-9.]/g, "");
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [isCartAnimating, setIsCartAnimating] = useState(false);
  const animationTimerRef = useRef(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch {}
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) {
      return;
    }

    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [isReady, items]);

  useEffect(
    () => () => {
      if (animationTimerRef.current) {
        window.clearTimeout(animationTimerRef.current);
      }
    },
    []
  );

  const triggerCartAnimation = () => {
    setIsCartAnimating(false);
    if (animationTimerRef.current) {
      window.clearTimeout(animationTimerRef.current);
    }

    window.requestAnimationFrame(() => {
      setIsCartAnimating(true);
      animationTimerRef.current = window.setTimeout(() => {
        setIsCartAnimating(false);
      }, 520);
    });
  };

  const addItem = (item) => {
    setItems((current) => {
      const existing = current.find((entry) => entry.key === item.key);

      if (existing) {
        return current.map((entry) =>
          entry.key === item.key
            ? { ...entry, quantity: entry.quantity + (item.quantity ?? 1) }
            : entry
        );
      }

      return [...current, { ...item, quantity: item.quantity ?? 1 }];
    });

    triggerCartAnimation();
  };

  const updateQuantity = (key, quantity) => {
    setItems((current) =>
      current
        .map((item) => (item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key) => {
    setItems((current) => current.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setItems([]);
  };

  const value = useMemo(() => {
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + parseAmount(item.amount) * item.quantity, 0);

    return {
      items,
      totalItems,
      subtotal,
      isCartAnimating,
      addItem,
      updateQuantity,
      removeItem,
      clearCart
    };
  }, [isCartAnimating, items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}
