import { DomainBase } from '../domain/domainBase.model';
export interface RskSubscriptionRelation extends DomainBase {
    rskSubscriptionRelationPk?: number;
    rsksn?: number;
    loginid?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    subscriptionIdent?: string;
}