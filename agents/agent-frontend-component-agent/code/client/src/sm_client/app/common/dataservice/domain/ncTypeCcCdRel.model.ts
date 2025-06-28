import { DomainBase } from '../domain/domainBase.model';
export interface NcTypeCcCdRel extends DomainBase {
    ncTypeCcCdRelPk?: number;
    ncType?: string;
    causeCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    isNew?: string;
    isEdited?: string;
    isDelete?: string;
    description?: string;
}