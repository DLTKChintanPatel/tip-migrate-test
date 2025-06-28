import { DomainBase } from '../domain/domainBase.model';
export interface QSavedQueryAcIdRel extends DomainBase {
    qSavedQueryAcIdRelPk?: number;
    qSavedQueryId?: number;
    loginid?: string;
    rStatus?: string;
    whoModified?: string;
    dateModified?: string;
    businessUnit?: string;
}