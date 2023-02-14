import { DomainBase } from '../domain/domainBase.model';
export interface CmAging extends DomainBase {
    cmsn?: number;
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
    cmAgingPk?: number;
}