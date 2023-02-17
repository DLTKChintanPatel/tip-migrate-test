import { DomainBase } from '../domain/domainBase.model';
export interface GPlanAppr extends DomainBase {
    gPlanApprPk?: number;
    revision?: string;
    approvedBy?: string;
    asmntOrder?: number;
    planApprovalStatus?: string;
    businessUnit?: string;
    transactedBy?: string;
    transactionCompleted?: string;
    planItem?: string;
    itemValue?: string;
    planNumber?: number;
    planRevision?: number;
    specInstSn?: number;
    stepOrder?: number;
    stepOrderSub?: number;
}