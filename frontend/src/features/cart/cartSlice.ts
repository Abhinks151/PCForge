import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/types/productType";

export interface CartItem extends Product {
  quantity: number;
  quantityAvailable: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const item = state.items.find((i) => i._id === action.payload._id);

      if (item) {
        if (item.quantity < item.quantityAvailable) {
          item.quantity += 1;
        }
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
          quantityAvailable: action.payload.quantity,
        });
      }
    },

    incrementQuantity: (state, action: PayloadAction<{ _id: string }>) => {
      const item = state.items.find((i) => i._id === action.payload._id);

      if (item && item.quantity < item.quantityAvailable) {
        item.quantity += 1;
      }
    },

    decrementQuantity: (state, action: PayloadAction<{ _id: string }>) => {
      const item = state.items.find((i) => i._id === action.payload._id);

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    removeFromCart: (state, action: PayloadAction<{ _id: string }>) => {
      state.items = state.items.filter((i) => i._id !== action.payload._id);
    },

    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
