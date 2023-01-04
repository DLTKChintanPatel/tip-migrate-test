
export interface CAToNCRelationRequestDTO {
    businessUnit?: string;
    caNumber?: string;
    caPartNumber?: string;
    caLocation?: string;
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: Map<String, Set<String>>;
}