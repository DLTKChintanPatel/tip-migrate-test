

export interface RiPgrpToComCritDTO{
    riPgrpToCritPk?:number;
    partGroup?:string;
    critCode?:string;
    critCodeOrder?:number;
    businessUnit?:string;
    warehouse?:string;
    appliesToCertify?:string;
    critDesc?:string;
    isDeleting?:boolean;
    revisedBy?:Date | string;
    dateRevised?:Date | string;
    isCreating?:boolean;
    origBusinessUnit?:string;
    rStatus?:string;
    passFailedRequired?:boolean;

}
