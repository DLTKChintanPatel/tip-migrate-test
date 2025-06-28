
export interface SiInitiateRequestDTO {
    risn?: number;
    businessUnit?: string;
    masterBusinessUnit?: string;
    partNumber?: string;
    partRevision?: string;
    supplier?: string;
    siteCode?: string;
    manufacturer?: string;
    poNumber?: string;
    poLine?: number;
    isCriteriaCert?: string;
    inspStatus?: string;
    whoModified?: string;
    beginningSn?: string;
    endingSn?: string;
    serials?: String[];
    lotQty?: number;
    stepOrder?: number;
    subStepOrder?: number;
    inspectionType?: string;
    allowRiUseCriteriaStatus?: string;
    releaseNum?: number;
    reinspect?: string;
}