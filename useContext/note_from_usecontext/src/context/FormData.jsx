import { createContext, useState} from "react";

export const FormaDataContext = createContext()

export const FormaDataContextProvider = ({children})=>{
    const [formData,setFormData] = useState([])
    return <FormaDataContext.Provider value={{formData,setFormData}}>
        {children}
    </FormaDataContext.Provider>
}