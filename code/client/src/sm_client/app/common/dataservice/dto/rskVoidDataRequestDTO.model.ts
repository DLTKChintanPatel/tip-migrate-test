
export interface RskVoidDataRequestDTO {
    rskNumber?: string;
    rskPo?: string;
    rskLn?: number;
    rskStatus?: string[];
    partNumber?: string;
    supplierSiteCodeMap?: Map<String,Set<String>>;
}