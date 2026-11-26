import axios,{AxiosError,InternalAxiosRequestConfig} from "axios";
import {ApiError}from "../types/models";

export const API_BASE_URL = "https://bibliotecaactiva-api.aaron-navarro.workers.dev/api";

const api=axios.create({baseURL:API_BASE_URL, headers:{"Content-Type":"application/json"}});
api.interceptors.request.use(
    (config:InternalAxiosRequestConfig) =>{
        const token=localStorage.getItem("token");
        if(token && config.headers){config.headers.Authorization=`Bearer ${token}`;}
        return config;
    },
    ((error:AxiosError) =>Promise.reject(error))
);

api.interceptors.response.use(
    (response) => response,
    (error:AxiosError<ApiError>) => {
        if(error.response?.status === 401 && !error.config?.url?.includes("/auth/login")){localStorage.removeItem("token");
        window.location.href="/login";
    }return Promise.reject(error);}
);
export default api;