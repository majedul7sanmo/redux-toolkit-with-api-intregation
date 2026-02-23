import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0,
}

export const addToCard = createSlice({
    name: 'cart', 
    initialState,
    reducers: {
        addItem: (state)=>{
            state.value += 1;
        },
        removeItem: (state) => {
            if (state.value > 0) {
                state.value -= 1;
            }
        },
        clearAllItems: (state)=>{
            state.value = 0;
        },
    }
})

export const {addItem, removeItem, clearAllItems} = addToCard.actions;
export default addToCard.reducer