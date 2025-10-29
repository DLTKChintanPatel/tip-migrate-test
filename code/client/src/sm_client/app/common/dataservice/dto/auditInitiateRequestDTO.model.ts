
export interface AuditInitiateRequestDTO {
    amsn?: number;
    supplier?: string;
    siteCode?: string;
    project?: string;
    locationCode?: string;
    factoryCode?: string;
    auditType?: string;
    typeRev?: number;
    businessUnit?: string;
    partNumber?: string;
    isPreview?: boolean;
    userAcceptedAllWarnings?: boolean;
}