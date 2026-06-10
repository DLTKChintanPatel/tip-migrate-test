import { DomainBase } from '../domain/domainBase.model';
export interface NcAppr extends DomainBase {
    ncApprPk?: number;
    presp?: string;
    ncsn?: number;
    revision?: string;
    asmntOrder?: number;
    approvedby?: string;
    datetimeAppr?: string;
    approvalStatus?: string;
    businessUnit?: string;
    linkedApprGroup?: string;
    apprRejectReason?: string;
    apprRejectCommentMtsn?: number;
    markNoNaAppr?: string;
}