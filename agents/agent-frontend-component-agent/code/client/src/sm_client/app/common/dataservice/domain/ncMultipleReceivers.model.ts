import { DomainBase } from '../domain/domainBase.model';
export interface NcMultipleReceivers extends DomainBase {
    ncMultipleReceiversPk?: number;
    ncsn?: number;
    receiverNum?: string;
    poNumber?: string;
    lineNumber?: number;
    businessUnit?: string;
    addedReceiverQty?: number;
    releaseNum?: number;
    lotQty?: number;
}