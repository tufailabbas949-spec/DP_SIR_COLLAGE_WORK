import { createSlice } from "@reduxjs/toolkit";


const counterSlice = createSlice({
    name:"count",
    initialState:{
        count:0
    },
    reducers:{
        increment:(state,action)=>{
            state.count++
        },
        decrement:(state,action)=>{
             state.count--
        },
        increaseByValue:(state,action)=>{
            state.count = state.count + Number(action.payload)
        },
        resetCount:(state)=>{
            state.count = 0
        }
    }
})

console.log("counterSlice",counterSlice)
console.log(counterSlice)
export  const {increaseByValue,increment,decrement,resetCount} = counterSlice.actions

export default counterSlice.reducer

