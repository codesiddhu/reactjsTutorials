import { createSlice } from "@reduxjs/toolkit";
import FetchProducts from "../ApiCalls/Products";
let initialState={
    loading:false,
    products:[],
    error:''
}
const ProductSlice = createSlice({
    name:'productSlice',
    initialState:initialState,
    reducers: {

    },
    extraReducers:(builder)=>{
        builder.addCase(FetchProducts.pending,(state)=>{
            state.loading=true;
        })
        builder.addCase(FetchProducts.fulfilled,(state,action)=>{
            state.loading=false;
            state.products=action.payload;
            
        })
        builder.addCase(FetchProducts.rejected,(state,action)=>{
            state.error=action.error.message;
            state.loading=false;
        })

    }
})

export default ProductSlice.reducer;