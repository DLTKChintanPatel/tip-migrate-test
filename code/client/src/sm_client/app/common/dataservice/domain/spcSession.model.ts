import { DomainBase } from '../domain/domainBase.model';
export interface SpcSession extends DomainBase {
    spcSessionPk?: number;
    sessionSn?: number;
    sessionDate?: Date;
    workOrder?: string;
    operationCode?: string;
    partNumber?: string;
    partRevision?: string;
    employee?: string;
    machine?: string;
    mtsn?: number;
    businessUnit?: string;
    modLinkSn?: number;
    modLinkFrom?: string;
    workCenter?: string;
}