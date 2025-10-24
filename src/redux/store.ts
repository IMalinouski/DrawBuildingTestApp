import { configureStore } from "@reduxjs/toolkit";
import rectDataReducer from "./slices/rectDataSlice.ts";
import targetActionReducer from "./slices/targetActionSlice.ts";

const store = configureStore({
    reducer: {
        rectData: rectDataReducer,
        targetAction: targetActionReducer
    }
});

export { store };
export type RootState = ReturnType<typeof store.getState>;
