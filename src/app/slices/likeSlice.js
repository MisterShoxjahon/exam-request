import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const loadLikeState = () => {
  try {
    const serializedState = localStorage.getItem('likeState');
    if (serializedState === null) {
      return { value: [] };
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Error loading like state from localStorage:', err);
    return { value: [] };
  }
};

const initialState = loadLikeState();

export const likeSlice = createSlice({
  name: "like",
  initialState,
  reducers: {
    addToLike: (state, action) => {
        const found = state.value.find((item) => item.id === action.payload.id);
        if(!found){
            state.value.push(action.payload);
            localStorage.setItem('likeState', JSON.stringify(state));
            toast.success('Успешно добавлено')
        }else {
            toast.warning('Этот продукт уже выбран')
        }
    },
    removeLike: (state, action) => {
        state.value = state.value.filter(item => item.id !== action.payload.id)
        localStorage.setItem('likeState', JSON.stringify(state));
        toast.success('Успешно удалено')
    }
  },
});

export const { addToLike, removeLike } = likeSlice.actions;
export default likeSlice.reducer;
