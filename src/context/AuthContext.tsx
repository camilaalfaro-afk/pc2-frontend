import {createContext,useContext,useState,ReactNode} from 'react';
interface AuthContextType{
    token: string | null; isAuthenticated:boolean;login:(newToken:string)=>void; logout:()=>void;
}
const AuthContext=createContext<AuthContextType | undefined>(undefined);
export const AuthProvider=({children}:{children:ReactNode})=>{
    const [token,setToken]=useState<string | null>(()=>localStorage.getItem("token"));
    const login=(newToken:string)=>{localStorage.setItem("token",newToken);setToken(newToken);};
    const logout=()=>{localStorage.removeItem("token");setToken(null);};
    return (
        <AuthContext.Provider value = {{token,isAuthenticated:!!token,login,logout}}>{children}</AuthContext.Provider>
    );
}
export function useAuth():AuthContextType{
    const context=useContext(AuthContext);
    if(!context){
        throw new Error("useAuth debe utilizarse dentro de AuthProvider");
    }return context;
}