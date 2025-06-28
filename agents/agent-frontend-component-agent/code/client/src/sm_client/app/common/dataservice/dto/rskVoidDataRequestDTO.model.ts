
export interface RskVoidDataRequestDTO {
    rskNumber?: string;
    rskPo?: string;
    rskLn?: number;
    rskStatus?: string[];
    partNumber?: string;
    supplierSiteCodeMap?: { [key: string]: string[] };
}