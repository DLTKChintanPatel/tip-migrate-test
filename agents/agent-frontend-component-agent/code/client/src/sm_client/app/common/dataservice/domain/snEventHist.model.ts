import { DomainBase } from '../domain/domainBase.model';
export interface SnEventHist extends DomainBase {
    snEventPk?: number;
    eventType?: string;
    description?: string;
    businessUnit?: string;
    RStatus?: string;
    cascadeEvent?: string;
    incrIntervalItems?: string;
    incrIntItemHours?: string;
    incrIntItemUse?: string;
    resetIntervalItems?: string;
    resetIntItemHours?: string;
    resetIntItemUse?: string;
    incrUseSegAdvInterval?: string;
    incrUseSegResetInterval?: string;
    incrHoursSegAdvInterval?: string;
    incrHoursSegResetInterval?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
    uiConfigWidth?: number;
    uiConfigHeight?: number;
    snEventHistPk?: number;
}