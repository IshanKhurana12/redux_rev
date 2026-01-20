import { createSlice } from "@reduxjs/toolkit";

const quantityManagerSlice = createSlice({
  name: "quantityManager",
  initialState: {
    quantities: {},
  },
  reducers: {
    setQuantity: (state, action) => {
      const { productId, quantity } = action.payload;
      state.quantities[productId] = quantity;
    },
    incrementQuantity: (state, action) => {
      const productId = action.payload;
      if (state.quantities[productId] !== undefined) {
        state.quantities[productId] += 1;
      } else {
        state.quantities[productId] = 1;
      }
    },
    decrementQuantity: (state, action) => {
      const productId = action.payload;
      if (state.quantities[productId] !== undefined && state.quantities[productId] > 0) {
        state.quantities[productId] -= 1;
      }
    },
  },
});

export const { setQuantity, incrementQuantity, decrementQuantity } = quantityManagerSlice.actions;

export default quantityManagerSlice.reducer;