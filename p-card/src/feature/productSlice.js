import { createSlice } from "@reduxjs/toolkit";
import { product } from "../data/productData";

const initialState = {
  selectedColor: product.colors[0]
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    changeColor: (state, action) => {
      state.selectedColor = action.payload;
    }
  }
});

export const { changeColor } = productSlice.actions;
export default productSlice.reducer;