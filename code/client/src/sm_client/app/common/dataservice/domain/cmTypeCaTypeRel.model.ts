import { DomainBase } from '../domain/domainBase.model';
export interface CmTypeCaTypeRel extends DomainBase {
    cmTypeCaTypeRelPk?: number;
    cmType?: string;
    caType?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}