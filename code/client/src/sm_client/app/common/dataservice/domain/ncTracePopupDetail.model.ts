import { DomainBase } from '../domain/domainBase.model';
export interface NcTracePopupDetail extends DomainBase {
    ncTracePopupDetailPk?: number;
    popupId?: number;
    ncsn?: number;
    businessUnit?: string;
    partNumber?: string;
    serialNumber?: string;
    whoModified?: string;
    dateModified?: string;
}