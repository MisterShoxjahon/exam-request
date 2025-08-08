import { configureStore } from "@reduxjs/toolkit";
import likeReducer from "../slices/likeSlice";
import cartReducer from "../slices/cardSlice";

export const store = configureStore({
    reducer: {
        like: likeReducer,
        cart: cartReducer
    }
})