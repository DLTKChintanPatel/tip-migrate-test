
export interface CAToAMRelationRequestDTO {
    businessUnit?: string;
    caNumber?: string;
    caLocation?: string;
    caPartNumber?: string;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}