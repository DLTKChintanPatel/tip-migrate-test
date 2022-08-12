import { DomainBase } from '../domain/domainBase.model';
export interface NcSerialMaster extends DomainBase {
    ncSerialMasterPk?: number;
    ncsn?: number;
    sn?: string;
    businessUnit?: string;
    ncTransactSn?: number;
    dateCode?: string;
    heatCode?: string;
    lotCode?: string;
    traceCode?: string;
    quantity?: number;
    modLinkTransactSn?: number;
    modLinkFrom?: string;
    storedUid?: string;
    rawUid?: string;
    concatenatedUid?: string;
}