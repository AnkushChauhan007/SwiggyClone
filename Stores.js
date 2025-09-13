 import { addItems ,IncrementItems ,DecrementItems } from "./CardSlicer";
 import CartReducer from "./CardSlicer";
 import { configureStore } from "@reduxjs/toolkit";


 export const store =configureStore({
    reducer:{
        cartslice:CartReducer,
    }
 })
 