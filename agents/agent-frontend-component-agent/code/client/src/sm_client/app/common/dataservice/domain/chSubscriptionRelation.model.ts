import { DomainBase } from '../domain/domainBase.model';
export interface ChSubscriptionRelation extends DomainBase {
    chSubscriptionRelationPk?: number;
    chsn?: number;
    loginid?: string;
    businessUnit?: string;
    dateModified?: Date;
    whoModified?: string;
    subscriptionIdent?: string;
}