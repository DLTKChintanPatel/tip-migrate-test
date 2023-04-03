import { DomainBase } from '../domain/domainBase.model';
export interface GtResultToolUsageHist extends DomainBase {
    gtResultToolUsageHistPk?: number;
    usageSn?: number;
    gtsn?: number;
    toolNum?: string;
    critCode?: string;
    critType?: string;
    critSn?: number;
    loginid?: string;
    dateUsed?: string;
    revision?: number;
    reasonModified?: string;
    businessUnit?: string;
}