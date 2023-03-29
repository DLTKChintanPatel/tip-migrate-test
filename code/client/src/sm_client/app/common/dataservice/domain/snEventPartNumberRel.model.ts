import { DomainBase } from '../domain/domainBase.model';
export interface SnEventPartNumberRel extends DomainBase {
    snEventPartNumberRelPk?: number;
    eventType?: string;
    businessUnit?: string;
    partNumber?: string;
    origBusinessUnit?: string;
    rstatus?: string;
    whoModified?: string;
    dateModified?: string;
    revision?: number;
}