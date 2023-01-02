import { DomainBase } from '../domain/domainBase.model';
export interface CaSubscriptionRelation extends DomainBase {
    caSubscriptionRelationPk?: number;
    casn?: number;
    loginid?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    subscriptionIdent?: string;
}