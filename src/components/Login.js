import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext';
import Shop from './Shop';

export default function Login() {

const{user,login,logout}=useAuth();
const{theme,toggleTheme}=useTheme();

//Local stata varaiable to capture the user name
const[name,setName]=useState("");

//style
const appstyle={
    background : theme === "light"? "#fff":"#333",
    color: theme === "light"? "#333":"#fff",
    minHeight:"100vh",
    padding:"20px"
}

if (user) {
return (
<div style={appstyle}>
    <h2>Hi.{user}</h2>
    <button onClick={logout}>Logout</button>
    <button onClick={toggleTheme}> toggle Theme</button>
    <Shop/>
</div>

)
}
return(
<div style={appstyle}>
    <input type='text' placeholder='Enter Your Name ' value={name} onChange={(e)=> setName(e.target.value)}/>
    <button onClick={()=>login(name)}>Login</button>
      <button onClick={toggleTheme}> toggle Theme</button>
</div>
)
}
