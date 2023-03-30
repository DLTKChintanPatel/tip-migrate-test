import { DomainBase } from '../domain/domainBase.model';
export interface IpResultToolUsage extends DomainBase {
    ipResultToolUsagePk?: number;
    usageSn?: number;
    ipsn?: number;
    toolNum?: string;
    critCode?: string;
    critType?: string;
    critSn?: number;
    loginid?: string;
    dateUsed?: string;
    businessUnit?: string;
    revision?: number;
    reasonModified?: string;
}