import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slice"
import productsReducer from "./productsSlice"
export const store = configureStore({
    reducer: {
        cart: cartReducer,
        products: productsReducer,
    },
})