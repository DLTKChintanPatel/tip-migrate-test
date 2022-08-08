import { DomainBase } from '../domain/domainBase.model';
export interface ApqAging extends DomainBase {
    apqsn?: number;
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
    apqAgingPk?: number;
}