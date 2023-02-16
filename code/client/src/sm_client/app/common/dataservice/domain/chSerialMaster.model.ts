import { DomainBase } from '../domain/domainBase.model';
export interface ChSerialMaster extends DomainBase {
    chSerialMasterPk?: number;
    chsn?: number;
    sn?: string;
    businessUnit?: string;
    storedUid?: string;
    rawUid?: string;
    concatenatedUid?: string;
}