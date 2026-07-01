import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
  category: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  gallery: string[];
  material: string;
  badge?: string;
  isBestSeller?: boolean;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  wishlist: string[];

  // Actions
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, delta: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleWishlist: (id: string) => void;
  isWished: (id: string) => boolean;

  // Computed
  getItemCount: () => number;
  getTotal: () => number;
  hasItems: () => boolean;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      wishlist: [],

      addItem: (product, size, quantity = 1) => {
        set((state) => {
          const existingIndex = state.items.findIndex(
            (item) => item.id === product.id && item.size === size
          );

          if (existingIndex >= 0) {
            const newItems = [...state.items];
            newItems[existingIndex] = {
              ...newItems[existingIndex],
              quantity: newItems[existingIndex].quantity + quantity,
            };
            return { items: newItems, isOpen: true };
          }

          return {
            items: [
              ...state.items,
              {
                id: product.id,
                name: product.name,
                price: product.price,
                size,
                quantity,
                image: product.image,
                category: product.category,
              },
            ],
            isOpen: true,
          };
        });
      },

      removeItem: (id, size) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.id === id && item.size === size)
          ),
        }));
      },

      updateQuantity: (id, size, delta) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id && item.size === size
              ? { ...item, quantity: Math.max(1, item.quantity + delta) }
              : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),

      toggleWishlist: (id) => {
        set((state) => ({
          wishlist: state.wishlist.includes(id)
            ? state.wishlist.filter((wid) => wid !== id)
            : [...state.wishlist, id],
        }));
      },

      isWished: (id) => get().wishlist.includes(id),

      getItemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),

      getTotal: () =>
        get().items.reduce(
          (sum, item) => sum + item.price * item.quantity,
          0
        ),

      hasItems: () => get().items.length > 0,
    }),
    {
      name: "woomann-cart",
      partialize: (state) => ({
        items: state.items,
        wishlist: state.wishlist,
      }),
    }
  )
);
