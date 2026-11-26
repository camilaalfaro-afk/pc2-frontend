export interface PaginatedResponse<T>{
    items: T[];
    page: number;
    size: number;
    totalItems:number;
    totalPages:number;    
}

export interface ApiError{
    code:string;message:string;
}

export interface AuthResponse{
    token:string;
}

export interface LibraryResources{
    id:number; name:string;description:string;author:string;category:string;availableCopies:number;
}

export interface UserOperations{
    id:string;resourceId:number; resourceName:string;requestedValue:number;status: "ACTIVE" | "RETURNED" | "CANCELLED" | string;
}