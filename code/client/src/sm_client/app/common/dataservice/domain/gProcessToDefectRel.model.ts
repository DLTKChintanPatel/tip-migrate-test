import { DomainBase } from '../domain/domainBase.model';
export interface GProcessToDefectRel extends DomainBase {
    gprocessToDefectRelPk?: number;
    processCode?: string;
    defectCode?: string;
    dateModified?: string;
    whoModified?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}