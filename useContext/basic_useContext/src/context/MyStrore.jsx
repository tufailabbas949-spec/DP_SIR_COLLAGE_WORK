import { createContext } from "react";

export const MyStore = createContext()

export const ContextProvider = ({children}) =>{
    const data = "data hu main context ka "
    return <MyStore.Provider value={data}>
        {children}
    </MyStore.Provider>

}