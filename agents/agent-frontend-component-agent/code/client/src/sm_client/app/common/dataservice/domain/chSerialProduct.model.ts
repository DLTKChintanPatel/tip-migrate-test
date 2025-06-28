import { DomainBase } from '../domain/domainBase.model';
export interface ChSerialProduct extends DomainBase {
    chSerialProductPk?: number;
    chsn?: number;
    sn?: string;
    chLetter?: string;
    businessUnit?: string;
    storedUid?: string;
    rawUid?: string;
    concatenatedUid?: string;
}