import { DomainBase } from '../domain/domainBase.model';
export interface CaSuprecPopHeaderAudit extends DomainBase {
    caSuprecPopHeaderAuditPk?: number;
    caSuprecPopHeaderPk?: number;
    casn?: number;
    canumber?: string;
    caLetter?: string;
    caLetterOrd?: number;
    businessUnit?: string;
    revision?: number;
    whoModified?: string;
    dateModified?: string;
    totalCostIncurred?: number;
    totalCostRecovered?: number;
    recoveryPct?: number;
    summaryMtsn?: number;
    summaryAttachmentGrp?: number;
    supplier?: string;
    siteCode?: string;
    dateCompleted?: string;
    totalLabor?: number;
    totalLaborCost?: number;
    totalOther?: number;
    totalMaterial?: number;
}