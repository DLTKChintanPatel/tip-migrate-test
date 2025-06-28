import { DomainBase } from '../domain/domainBase.model';
export interface RiResultToolUsageHist extends DomainBase {
    riResultToolUsageHistPk?: number;
    usageSn?: number;
    risn?: number;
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