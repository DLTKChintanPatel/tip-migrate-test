import { DomainBase } from '../domain/domainBase.model';
export interface DmAging extends DomainBase {
    dmAgingPk?: number;
    dmsn?: number;
    actionDate?: string;
    beforeStat?: string;
    afterStat?: string;
    afterResp?: string;
    afterDept?: string;
    actionBy?: string;
    docRev?: string;
    prevActionDate?: string;
    delayMin?: number;
    agingMtsn?: number;
    businessUnit?: string;
    attachmentGrp?: number;
}