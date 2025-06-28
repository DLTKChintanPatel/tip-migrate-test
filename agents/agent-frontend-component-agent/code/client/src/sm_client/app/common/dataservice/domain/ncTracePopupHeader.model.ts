import { DomainBase } from '../domain/domainBase.model';
export interface NcTracePopupHeader extends DomainBase {
    ncTracePopupHeaderPk?: number;
    ncsn?: number;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
}