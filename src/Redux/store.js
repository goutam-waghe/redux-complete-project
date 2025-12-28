import { configureStore } from "@reduxjs/toolkit";
import CartSlice from "./Slice/CartSlice";
import ProductSlice from "./Slice/Product"


export const store = configureStore({
    reducer:{
        cart:CartSlice ,
        products:ProductSlice
    }
})

