import { DomainBase } from '../domain/domainBase.model';
export interface NcSerialDisp extends DomainBase {
    ncSerialDispPk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    businessUnit?: string;
    ncTransactSn?: number;
    quantity?: number;
}