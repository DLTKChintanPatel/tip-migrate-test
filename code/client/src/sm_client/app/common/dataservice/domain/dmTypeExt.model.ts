import { DomainBase } from '../domain/domainBase.model';
export interface DmTypeExt extends DomainBase {
    dmTypePk?: number;
    businessUnit?: string;
    dmTypeCode?: string;
    useEmailForDm?: string;
    notiTempltWarnUser?: string;
    notiTempltReassigned?: string;
    notiTempltEscalation?: string;
    requireCompleteCm?: string;
    programValidate?: string;
    reqApprRejectReason?: string;
    reqApprRejectComment?: string;
}