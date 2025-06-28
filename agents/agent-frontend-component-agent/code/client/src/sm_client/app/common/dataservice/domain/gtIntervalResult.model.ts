import { DomainBase } from '../domain/domainBase.model';
export interface GtIntervalResult extends DomainBase {
    gtIntervalResultPk?: number;
    toolNum?: string;
    intervalType?: string;
    intervalFrequency?: number;
    intervalsQtyToDate?: number;
    revision?: number;
    rstatus?: string;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
}