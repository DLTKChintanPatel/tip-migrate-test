import { DomainBase } from '../domain/domainBase.model';
export interface GtResultToolUsage extends DomainBase {
    gtResultToolUsagePk?: number;
    usageSn?: number;
    gtsn?: number;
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