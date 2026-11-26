import {useState,FormEvent} from "react";
import {Link, useNavigate} from "react-router-dom";
import {AxiosError}from "axios";
import api from "../api/axios";
import { ApiError,AuthResponse } from "../types/models";
import {useAuth}from"../context/AuthContext";


export default function LoginPage(){
    const navigate=useNavigate();
    const {login}=useAuth();
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [error,setError]=useState<string | null>(null);
    const [submitting,setSubmitting]=useState(false);
    const handleSubmit = async(e:FormEvent)=>{
        e.preventDefault();setError(null);
        if(!email.trim()||password){
            setError("Ingresa correo y contraseña");
            return;
        }
        setSubmitting(true);
        try{
            const{data}=await api.post<AuthResponse>("/auth/login",{
                email:email.trim(),password,
            });

        }
        catch(err){
            const axiosErr=err as AxiosError<ApiError>;
            setError(axiosErr.response?.data?.message || "credenciales incorrectas");

        }finally{
            setSubmitting(false);
        };
    }
}