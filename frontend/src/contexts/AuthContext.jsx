import { createContext, useContext, useMemo, useState } from 'react';
const AuthContext=createContext();
export const AuthProvider=({children})=>{const [user,setUser]=useState(JSON.parse(localStorage.getItem('user')||'null'));const login=(token,u)=>{localStorage.setItem('token',token);localStorage.setItem('user',JSON.stringify(u));setUser(u);};const logout=()=>{localStorage.clear();setUser(null);};const value=useMemo(()=>({user,login,logout}),[user]);return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>};
export const useAuth=()=>useContext(AuthContext);
