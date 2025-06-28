import { DomainBase } from '../domain/domainBase.model';
export interface FmeTypeRptTypeRel extends DomainBase {
    fmeTypeRptTypeRelPk?: number;
    fmeType?: string;
    fmeRptType?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    origBusinessUnit?: string;
}