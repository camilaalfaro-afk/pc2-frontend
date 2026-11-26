import {Link,NavLink,useNavigate} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
interface NavbarProps{brandName?:string;}
export default function Navbar({
    brandName="BibliotecaActiva",
}:NavbarProps){
    const {logout}=useAuth();const navigate = useNavigate();
    const handleLogout=()=>{
        logout();navigate("/login",{replace:true});
    };
    const navLinkClass=({isActive}:{isActive:boolean})=>
        isActive ? "text-sm font-semibold text-indigo-600" : "text-sm font-medium text-slate-600 hover:text-slate-900";
    return (
        <header className="border-b border"
    )
}