import { DomainBase } from '../domain/domainBase.model';
export interface SnEventSegmentRel extends DomainBase {
    snEventSegmentRelPk?: number;
    eventType?: string;
    businessUnit?: string;
    elementId?: number;
    origBusinessUnit?: string;
    rstatus?: string;
    whoModified?: string;
    dateModified?: string;
    appliesToEvent?: string;
    revision?: number;
}