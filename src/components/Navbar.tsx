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
        <header className="border-b border-slate-200 bg-white shadow-sm">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <div className="flex items-center gap-6">
                    <Link to="/dashboard" className="text-lg font-bold text-indigo-600">
                    {brandName}</Link>
                    <nav className="flex items-baselinecenter gap-4">
                        <NavLink to="/dashboard" className={navLinkClass}>Catálogo</NavLink>
                        <NavLink to="/my-loans" className={navLinkClass}>Mis operaciones</NavLink>
                    </nav>
                </div>
                <button 
                type="button"
                onClick={handleLogout}
                className="rounded-md bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-200">Cerrar Sesión</button>
            </div>
        </header>
    );
}