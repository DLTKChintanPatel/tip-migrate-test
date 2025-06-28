import { DomainBase } from '../domain/domainBase.model';
export interface GtCalStdUsedHist extends DomainBase {
    gtCalStdUsedHistPk?: number;
    gtsn?: number;
    toolNum?: string;
    businessUnit?: string;
    dateUsed?: Date;
    autoLoad?: string;
    appliesToInspection?: string;
    whoModified?: string;
    dateModified?: string;
    gtCalStdUsedPk?: number;
}