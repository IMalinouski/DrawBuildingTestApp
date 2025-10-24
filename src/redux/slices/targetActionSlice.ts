import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from '@reduxjs/toolkit'
import { ActionType } from "../types/ActionType";

interface TargetAction {
    value: ActionType
}

const initialState : TargetAction = {
    value: ActionType.CreateRect
};

const targetActionSlice = createSlice({
    name: "targetAction",
    initialState,
    reducers: {
        changeTargetAction: (state, action: PayloadAction<ActionType>) => {
            state.value = action.payload;
        }
    }
});

export const {changeTargetAction} = targetActionSlice.actions;
export default targetActionSlice.reducer;