
export interface NcListEscalationRequestDTO {
    ncType?: string;
    ncnumber?: string;
    nextEscDate?:  string;
    selectedNcStatus?: string[];
    businessUnit?: string;
    supplierSiteCodeMap?: { [key: string]: string[] };
}