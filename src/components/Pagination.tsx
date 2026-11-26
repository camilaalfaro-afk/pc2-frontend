interface PaginationProps{page:number;totalPages:number;onPageChange:(newPage:number)=>void;}
export default function Pagination ({
    page,totalPages,onPageChange}:PaginationProps){
        const isEmpty =totalPages===0; const disablePrev=isEmpty || page <=1; const disableNext=isEmpty || page >=totalPages;
        return(
            <div role="group" 
            aria-label="Paginación del listado"
            className="mt-6 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3">
                <span className="text-sm text-slate-600">Página<strong className="font-semibold">{isEmpty?0:page}</strong>de{" "}
                <strong className="font-semibold">{totalPages}</strong></span>
                <div className="flex gap-2">
                    <button
                    type ="button"
                    disabled={disablePrev}
                    onClick={()=>onPageChange(page-1)}
                    className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">Anterior</button>
                    <button
                    type ="button"
                    disabled={disableNext}
                    onClick={()=>onPageChange(page+1)}
                    className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50">Siguiente</button>

                </div>
            </div>
        );
    }