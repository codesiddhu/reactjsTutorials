
import { createAsyncThunk } from "@reduxjs/toolkit";
const FetchProducts  =createAsyncThunk('products/fetchProducts', async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    return data;
})

export default FetchProducts;