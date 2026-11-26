import {Navigate,Outlet} from "react-router-dom";
import {useAuth} from "../context/AuthContext";
import Navbar from "./Navbar";
export default function ProtectedRoute(){
    const {isAuthenticated}=useAuth();
    if(!isAuthenticated){return <Navigate to = "/login" replace />;}
    return(
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Navbar />
            <main className="mx-auto max-w-5xl p-6">
                <Outlet/>
            </main>
        </div>
    );
}