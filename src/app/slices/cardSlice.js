import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const loadCartState = () => {
  try {
    const serializedState = localStorage.getItem('cartState');
    if (serializedState === null) {
      return { value: [] };
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Error loading cart state from localStorage:', err);
    return { value: [] };
  }
};

const initialState = loadCartState();

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const found = state.value.find((item) => item.id === action.payload.id);
      if (!found) {
        state.value.push(action.payload);
        localStorage.setItem('cartState', JSON.stringify(state));
        toast.success('Успешно добавлено')
      } else {
        toast.warning("Вы уже добавили этот продукт");
      }
    },
    removeCart: (state, action) => {
        state.value = state.value.filter(item=>item.id !== action.payload.id)
        localStorage.setItem('cartState', JSON.stringify(state));
        toast.success('Успешно удалено')
    }
  },
});

export const {addToCart, removeCart} = cartSlice.actions;
export default cartSlice.reducer
