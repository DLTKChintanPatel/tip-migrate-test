import { DomainBase } from '../domain/domainBase.model';
export interface NcSubscriptionRelation extends DomainBase {
    ncSubscriptionRelationPk?: number;
    ncsn?: number;
    loginid?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    subscriptionIdent?: string;
}