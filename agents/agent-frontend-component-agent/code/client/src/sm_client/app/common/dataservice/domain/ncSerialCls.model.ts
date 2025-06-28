import { DomainBase } from '../domain/domainBase.model';
export interface NcSerialCls extends DomainBase {
    ncSerialClsPk?: number;
    ncsn?: number;
    ncLetter?: string;
    lineNumber?: number;
    businessUnit?: string;
    ncTransactSn?: number;
    quantity?: number;
}