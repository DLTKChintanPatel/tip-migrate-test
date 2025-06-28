
export interface GetTraceStatusInternCustSnRelHistRequestDTO {
    partNumber?:string;
    serialnum?: string;
    snsn?: number;
    businessUnit?: string;
    rStatus?: string;
    allowQueryLbu?: string;
    queryLbu?: boolean;
}
