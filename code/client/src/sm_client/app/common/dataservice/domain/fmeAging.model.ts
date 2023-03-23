import { DomainBase } from '../domain/domainBase.model';
export interface FmeAging extends DomainBase {
    fmesn?: number;
    actionDate?: string;
    beforeStat?: string;
    afterStat?: string;
    afterResp?: string;
    afterDept?: string;
    actionBy?: string;
    revision?: string;
    prevActionDate?: string;
    delayMin?: number;
    agingMtsn?: number;
    attachmentGrp?: number;
    businessUnit?: string;
    fmeAgingPk?: number;
}