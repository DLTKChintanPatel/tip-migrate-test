import { DomainBase } from '../domain/domainBase.model';
export interface FmeTypeCaTypeRel extends DomainBase {
    fmeTypeCaTypeRelPk?: number;
    fmeType?: string;
    caType?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    origBusinessUnit?: string;
}