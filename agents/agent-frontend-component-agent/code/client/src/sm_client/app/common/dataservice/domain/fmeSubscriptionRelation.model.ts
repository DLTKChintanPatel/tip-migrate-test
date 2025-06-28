import { DomainBase } from '../domain/domainBase.model';
export interface FmeSubscriptionRelation extends DomainBase {
    fmeSubscriptionRelationPk?: number;
    fmesn?: number;
    loginid?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    subscriptionIdent?: string;
}