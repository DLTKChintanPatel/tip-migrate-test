
export interface CAToCHRelationRequestDTO {
    businessUnit?: string;
    caNumber?: string;
    caLocation?: string;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}