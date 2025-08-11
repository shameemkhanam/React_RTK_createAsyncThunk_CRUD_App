import { configureStore } from "@reduxjs/toolkit";
import  userDetail from "../features/userDetailsSlice";

export const store = configureStore({
    reducer:{
        app : userDetail
    }
});
// ✅ Inferred types for later use
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;