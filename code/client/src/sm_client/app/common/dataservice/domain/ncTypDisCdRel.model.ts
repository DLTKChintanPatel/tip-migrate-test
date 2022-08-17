import { DomainBase } from '../domain/domainBase.model';
export interface NcTypDisCdRel extends DomainBase {
    ncTypDisCdRelPk?: number;
    ncType?: string;
    disCode?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    isNew?: string;
    isEdited?: string;
    isDelete?: string;
    description?: string;
}