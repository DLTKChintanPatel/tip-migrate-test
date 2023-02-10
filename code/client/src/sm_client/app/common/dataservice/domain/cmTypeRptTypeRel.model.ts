import { DomainBase } from '../domain/domainBase.model';
export interface CmTypeRptTypeRel extends DomainBase {
    cmTypeRptTypeRelPk?: number;
    cmType?: string;
    cmRptType?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}