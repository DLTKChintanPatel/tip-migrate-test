import { DomainBase } from '../domain/domainBase.model';
export interface ChAging extends DomainBase {
    chAgingPk?: number;
    chsn?: number;
    businessUnit?: string;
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
    delayText?: string;
}