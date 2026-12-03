import react, { createContext, useState } from "react";
export const UserContext = createContext(); 

export const UserProvider = UserContext.Provider(()=>{
    const [user, setUser] = useState({
        name: '',
        email: '',
        password: ''
    })
})
  export const updateUser = (newUser) => {
    setUser(newUser);
  } 
  export default function useUser() {
    const context = react.useContext(UserContext)  ;
    return context;
  }