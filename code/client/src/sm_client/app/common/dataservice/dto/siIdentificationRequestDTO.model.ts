
export interface SiIdentificationRequestDTO {
    risn?: number;
    masterBusinessUnit?: string;
    partNumber?: string;
    businessUnit?: string;
    supplier?: string;
    siteCode?: string;
    inspStatus?: string;
    manufacturer?: string;
    poNumber?: string;
    poLine?: number;
    isCriteriaCert?: string;
    whoModified?: string;
    beginningSn?: string;
    endingSn?: string;
    serials?: String[];
    lotQty?: number;
    allowRiUseCriteriaStatus?: string;
    securityGroups?: string[];
    lockRecord?: boolean;
}