import { DomainBase } from '../domain/domainBase.model';
export interface GtCalStdUsed extends DomainBase {
    gtCalStdUsedPk?: number;
    gtsn?: number;
    toolNum?: string;
    businessUnit?: string;
    dateUsed?: Date;
    autoLoad?: string;
    appliesToInspection?: string;
    whoModified?: string;
    dateModified?: string;
}