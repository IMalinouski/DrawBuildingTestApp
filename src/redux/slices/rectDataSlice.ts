import type {StoreRectData} from "../rectDataMapper";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

interface RectAction {
    value: StoreRectData | null;
}

const initialState : RectAction = {
    value: null
};

const rectDataSlice = createSlice({
    name: "reactDataAction",
    initialState,
    reducers: {
        setRectData: (state, action : PayloadAction<StoreRectData>) => {
            state.value = action.payload;
        }
    }
});

export const {setRectData} = rectDataSlice.actions;
export default rectDataSlice.reducer;
