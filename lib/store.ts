import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  restaurantId: string
}

export interface Restaurant {
  id: string
  name: string
  description: string
  image: string
  rating: number
  deliveryTime: string
  deliveryFee: number
  cuisine: string
  menu: MenuItem[]
  address?: string
  parkingLot?: boolean
}

export interface CartItem extends MenuItem {
  quantity: number
}

interface AppState {
  restaurants: Restaurant[]
  cart: CartItem[]
  loading: boolean
  error: string | null

  // Actions
  setRestaurants: (restaurants: Restaurant[]) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  addToCart: (item: MenuItem) => void
  removeFromCart: (itemId: string) => void
  updateCartItemQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartItemCount: () => number
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      restaurants: [],
      cart: [],
      loading: false,
      error: null,

      setRestaurants: (restaurants) => set({ restaurants }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),

      addToCart: (item) => {
        const cart = get().cart
        const existingItem = cart.find((cartItem) => cartItem.id === item.id)

        if (existingItem) {
          set({
            cart: cart.map((cartItem) =>
              cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
            ),
          })
        } else {
          set({
            cart: [...cart, { ...item, quantity: 1 }],
          })
        }
      },

      removeFromCart: (itemId) => {
        set({
          cart: get().cart.filter((item) => item.id !== itemId),
        })
      },

      updateCartItemQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(itemId)
          return
        }

        set({
          cart: get().cart.map((item) => (item.id === itemId ? { ...item, quantity } : item)),
        })
      },

      clearCart: () => set({ cart: [] }),

      getCartTotal: () => {
        return get().cart.reduce((total, item) => total + item.price * item.quantity, 0)
      },

      getCartItemCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0)
      },
    }),
    {
      name: "foodie-app-storage",
      partialize: (state) => ({ cart: state.cart }),
    },
  ),
)
