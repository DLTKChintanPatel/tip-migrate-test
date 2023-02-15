import { DomainBase } from '../domain/domainBase.model';
export interface CmSubscriptionRelation extends DomainBase {
    cmSubscriptionRelationPk?: number;
    cmsn?: number;
    loginid?: string;
    businessUnit?: string;
    dateModified?: string;
    whoModified?: string;
    subscriptionIdent?: string;
}