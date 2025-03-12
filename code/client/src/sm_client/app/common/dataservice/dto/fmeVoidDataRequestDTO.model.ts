

export interface FmeVoidDataRequestDTO  {
    fmeNumber?: string;
    fmePn?: string;
    fmePo?: string;
    fmeLn?: number;
    fmeStatus?: string[];
    supplierSiteCodeMap?: { [key: string]: string[] };
}