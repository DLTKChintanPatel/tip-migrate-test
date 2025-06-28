
export interface ApqVoidDataRequestDTO  {
    apqNumber?: string;
    apqPo?: string;
    apqLn?: number;
    apqStatus?: string[];
    supplierSiteCodeMap?: { [key: string]: string[] };
}