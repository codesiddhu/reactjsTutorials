import CrudSlice from "../Slice/Slice";
import { configureStore } from "@reduxjs/toolkit";
const Store = configureStore({
    reducer: {
        users: CrudSlice
    }
});

export default Store;