import { configureStore } from '@reduxjs/toolkit'
import  counterSlice from '../state/counterSlice'
 export const store = configureStore({
    reducer:{
        counter:counterSlice
    }
})