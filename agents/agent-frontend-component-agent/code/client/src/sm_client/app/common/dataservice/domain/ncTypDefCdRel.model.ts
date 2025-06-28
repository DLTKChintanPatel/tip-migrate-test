import { DomainBase } from '../domain/domainBase.model';
export interface NcTypDefCdRel extends DomainBase {
    ncTypDefCdRelPk?: number;
    ncType?: string;
    defectCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    isNew?: string;
    isEdited?: string;
    isDelete?: string;
    description?: string;
}