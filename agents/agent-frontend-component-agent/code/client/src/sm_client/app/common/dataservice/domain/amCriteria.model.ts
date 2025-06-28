import { DomainBase } from '../domain/domainBase.model';
export interface AmCriteria extends DomainBase {
    amCriteriaPk?: number;
    auditType?: string;
    supplier?: string;
    processCode?: string;
    location?: string;
    partNumber?: string;
    critSn?: number;
    critCode?: string;
    critDesc?: string;
    critRev?: number;
    critDate?: string;
    critCodeOrder?: number;
    whoModified?: string;
    skillLevel?: string;
    instMtsn?: number;
    minScore?: number;
    maxScore?: number;
    weight?: number;
    passFailRequired?: string;
    rstatus?: string;
    attachmentGrp?: number;
    businessUnit?: string;
    attachmentGrpTemplate?: number;
    siteCode?: string;
}