import { DomainBase } from '../domain/domainBase.model';
export interface GItemMasterRelSegment extends DomainBase {
    gitemMasterRelSegmentPk?: number;
    partNumber?: string;
    businessUnit?: string;
    elementId?: number;
    origBusinessUnit?: string;
    rstatus?: string;
    intervalHours?: number;
    intervalHoursWarn?: number;
    lifeLimitHours?: number;
    lifeHoursWarn?: number;
    intervalUse?: number;
    intervalUseWarn?: number;
    lifeLimitUse?: number;
    lifeUseWarn?: number;
    lifeUse?: number;
    whoModified?: string;
    dateModified?: string;
    itemMasterRevision?: number;
}