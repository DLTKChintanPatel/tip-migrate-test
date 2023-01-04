import { DomainBase } from '../domain/domainBase.model';
export interface ApqSubscriptionRelation extends DomainBase {
    apqSubscriptionRelationPk?: number;
    apqsn?: number;
    loginid?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    subscriptionIdent?: string;
}