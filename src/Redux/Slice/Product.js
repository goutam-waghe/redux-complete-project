import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchAllProducts = createAsyncThunk(
  "Product/fetcAllproducts",
  async () => {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();
    console.log(products)
    return products;
  }
);

const productSlice = createSlice({
  name: "Product",
  initialState: {
    laoding:true,
    error:false,
    data :[],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAllProducts.pending, (state , action) => {
     state.laoding = true
    });
    builder.addCase(fetchAllProducts.fulfilled, (state , action) => {
        state.laoding = false 
        state.data = action.payload
    });
    builder.addCase(fetchAllProducts.rejected , (state , action) => {
        state.laoding = false
        state.error = true
    })
  },
});
export const { laoding , error , data } = productSlice.actions;

export default productSlice.reducer;
