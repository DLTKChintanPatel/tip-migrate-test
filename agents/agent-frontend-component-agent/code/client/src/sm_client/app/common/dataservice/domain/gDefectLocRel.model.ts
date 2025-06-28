import { DomainBase } from '../domain/domainBase.model';
export interface GDefectLocRel extends DomainBase {
    gdefectLocRelPk?: number;
    defectLocation?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    defectCode?: string;
    origBusinessUnit?: string;
}