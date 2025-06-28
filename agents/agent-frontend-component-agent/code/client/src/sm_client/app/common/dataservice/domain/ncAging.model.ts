import { DomainBase } from '../domain/domainBase.model';
export interface NcAging extends DomainBase {
    ncAgingPk?: number;
    ncsn?: number;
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