import { DomainBase } from '../domain/domainBase.model';
export interface IpResultToolUsageHist extends DomainBase {
    ipResultToolUsageHistPk?: number;
    usageSn?: number;
    ipsn?: number;
    toolNum?: string;
    critCode?: string;
    critType?: string;
    critSn?: number;
    loginid?: string;
    dateUsed?: Date;
    revision?: number;
    reasonModified?: string;
    businessUnit?: string;
}