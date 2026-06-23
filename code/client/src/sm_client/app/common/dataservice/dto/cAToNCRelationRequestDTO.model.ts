
export interface CAToNCRelationRequestDTO {
    businessUnit?: string;
    caNumber?: string;
    caPartNumber?: string;
    caLocation?: string;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: { [key: string]: string[] };
}