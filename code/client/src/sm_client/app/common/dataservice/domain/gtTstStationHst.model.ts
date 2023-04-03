import { DomainBase } from '../domain/domainBase.model';
export interface GtTstStationHst extends DomainBase {
    gtTstStationHstPk?: number;
    toolNum?: string;
    subToolNum?: string;
    whoModified?: string;
    dateModified?: string;
    reasonModified?: string;
    businessUnit?: string;
}