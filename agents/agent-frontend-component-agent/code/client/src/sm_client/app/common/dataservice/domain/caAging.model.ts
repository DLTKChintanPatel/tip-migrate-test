import { DomainBase } from '../domain/domainBase.model';
export interface CaAging extends DomainBase {
    caAgingPk?: number;
    casn?: number;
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
    businessUnit?: string;
    attachmentGrp?: number;
}