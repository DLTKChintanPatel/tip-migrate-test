
export interface CAToAMRelationRequestDTO {
    businessUnit?: string;
    caNumber?: string;
    caLocation?: string;
    caPartNumber?: string;
    showSqlQuery?: boolean;
    isReportTypePDF?: boolean;
    supplierSiteCodeMap?: Map<String, Set<string>>;
}