import { DomainBase } from '../domain/domainBase.model';
export interface IpSkipLotAudit extends DomainBase {
    partNumber?: string;
    partRevision?: string;
    operationCode?: string;
    partGroup?: string;
    lotsSkipped?: number;
    currentSkipped?: number;
    lastSkipDate?: string;
    lastSkipSn?: number;
    lastInspection?: string;
    overrideDays?: number;
    qualLotsReq?: number;
    qualLotsCompl?: number;
    qualDays?: number;
    rStatus?: string;
    businessUnit?: string;
    revision?: number;
    whoModified?: string;
    dateModified?: string;
    ipSkipLotPk?: number;
    ipSkipLotAuditPk?: number;
}