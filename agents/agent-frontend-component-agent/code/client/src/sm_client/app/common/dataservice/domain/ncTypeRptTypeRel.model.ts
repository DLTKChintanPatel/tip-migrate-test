import { DomainBase } from '../domain/domainBase.model';
export interface NcTypeRptTypeRel extends DomainBase {
    ncTypeRptTypeRelPk?: number;
    ncType?: string;
    ncRptType?: string;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    isNew?: string;
    isDelete?: string;
    isEdited?: string;
}