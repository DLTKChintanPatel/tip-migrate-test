

export interface FmeVoidDataRequestDTO  {
    fmeNumber?: string;
    fmePn?: string;
    fmePo?: string;
    fmeLn?: number;
    fmeStatus?: string[];
    supplierSiteCodeMap?: Map<String, Set<String>>;
}