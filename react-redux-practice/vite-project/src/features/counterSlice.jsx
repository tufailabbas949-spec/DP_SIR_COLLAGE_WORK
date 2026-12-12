import {createSlice} from '@reduxjs/toolkit'

export const counterSlice = createSlice({
    name:'count',
    initialState:{
        count:0,
    },
    reducers:{
        increase: (state,action)=>{
            console.log(action.payload)
            state.count += 1
        },
        decrease: (state,action)=>{
             console.log(action.payload)
            state.count-= 1
        }
    }
})
console.log(counterSlice)
export default counterSlice.reducer
export const {increase,decrease } = counterSlice.actions