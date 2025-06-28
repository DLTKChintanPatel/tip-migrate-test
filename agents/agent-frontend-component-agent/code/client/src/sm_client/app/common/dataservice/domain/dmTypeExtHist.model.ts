import { DomainBase } from '../domain/domainBase.model';
export interface DmTypeExtHist extends DomainBase {
    dmTypeHistPk?: number;
    dmTypePk?: number;
    typeRev?: number;
    businessUnit?: string;
    dmTypeCode?: string;
    useEmailForDm?: string;
    notiTempltWarnUser?: string;
    notiTempltReassigned?: string;
    notiTempltEscalation?: string;
    requireCompleteCm?: string;
    programValidate?: string;
}