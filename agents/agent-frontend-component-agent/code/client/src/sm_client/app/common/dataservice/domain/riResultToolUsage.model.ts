import { DomainBase } from '../domain/domainBase.model';
export interface RiResultToolUsage extends DomainBase {
    riResultToolUsagePk?: number;
    usageSn?: number;
    risn?: number;
    toolNum?: string;
    critCode?: string;
    critType?: string;
    critSn?: number;
    loginid?: string;
    dateUsed?: Date;
    businessUnit?: string;
    revision?: number;
    reasonModified?: string;
}