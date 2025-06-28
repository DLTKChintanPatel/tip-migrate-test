import { DomainBase } from '../domain/domainBase.model';
export interface GCustomerParts extends DomainBase {
    gcustomerPartsPk?: number;
    customerNumber?: string;
    partNumber?: string;
    businessUnit?: string;
    autoGenSerialNumber?: string;
    serialNumberUniqueness?: string;
    autoAssignSerial?: string;
    startingSerialNumber?: string;
    endingSerialNumber?: string;
    lastSerialNumberUsed?: string;
    patternNumber?: string;
    partFamily?: string;
    origBusinessUnit?: string;
}