import { configureStore } from "@reduxjs/toolkit";
import songReducer from '../pages/Slice'


export const store = configureStore({
    reducer : {
        songs : songReducer
    }
})

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>