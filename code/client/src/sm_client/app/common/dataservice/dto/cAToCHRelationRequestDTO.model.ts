
export interface CAToCHRelationRequestDTO {
    businessUnit?: string;
    caNumber?: string;
    caLocation?: string;
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}