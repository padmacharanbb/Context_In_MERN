import React, { createContext, useContext, useState } from 'react'

const Themecontext=createContext();

export default function ThemeProvider({children}) {
    const[theme,setTheme]=useState("light")

    //Function to change the Theme
    const toggleTheme = () => {
        setTheme((prev)=> (prev === "light"?"dark":"light"));
    }
  return (
    <Themecontext.Provider value={{theme,toggleTheme}}>
        {children}
    </Themecontext.Provider>
  )
}
export const useTheme = () =>{
    return useContext(Themecontext);
}
