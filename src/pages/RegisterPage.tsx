import {useState,FormEvent} from "react";
import {Link, useNavigate} from "react-router-dom";
import {AxiosError}from "axios";
import api from "../api/axios";
import { ApiError } from "../types/models";

export default function RegisterPge(){
    const navigate=useNavigate();
    const [name,setName]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [errors,setErrors]=useState<{
        name?:string;email?:string;password?:string;general?:string;
    }>({});const [submitting,setSubmitting]= useState(false);
    const validate =()=>{
        const nextErrors:typeof errors={}; const trimmedName=name.trim();
        if(!trimmedName || trimmedName.length>100){
            nextErrors.name="Nombre obligatorio (max 100 caracteres)";
        }
        if(!/[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length >254){
            nextErrors.name="ingresar correo válido";
        }
        if(!/^[\x20-\x7E]{8,72}$/.test(password)){
            nextErrors.name="ingresar contraseña entre 8 y 72 caracteres ASCII";
        }
        setErrors(nextErrors);return Object.keys(nextErrors).length ===0;

    };
    const handleSubmit=async(e:FormEvent)=>{
        e.preventDefault();if(!validate()) return;
        setSubmitting(true);
        try{
            await api.post("/auth/register",{
                name:name.trim(),email:email.trim(),password:password,
            });navigate("/login", {replace:true});
        }
        catch(err){
            const axiosErr=err as AxiosError<ApiError>;
            if(axiosErr.response?.data?.code==="EMAIL_EXISTS"){
                setErrors({email:"correo existe"});
            }else{setErrors({general:
                axiosErr.response?.data?.message || "no se pudo completar el registro",
            });}
        
        }
        finally {
                setSubmitting(false);
            }
        return(
            
        )
    }

}