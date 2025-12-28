import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice(
    {
        name:"Cart" ,
        initialState:[], 
        reducers:{
            addItme:( state , action)=> {
                state.push(action.payload)
                return state
             }
        }, 
      
    }
)
export const {addItme} =   CartSlice.actions
export default CartSlice.reducer