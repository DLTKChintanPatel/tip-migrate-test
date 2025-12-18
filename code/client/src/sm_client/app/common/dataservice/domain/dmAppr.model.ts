import { DomainBase } from '../domain/domainBase.model';
export interface DmAppr extends DomainBase {
    dmApprPk?: number;
    dmsn?: number;
    presp?: string;
    docRev?: string;
    asmntOrder?: number;
    approvedBy?: string;
    datetimeAppr?: string;
    approvalStatus?: string;
    businessUnit?: string;
    apprRejectReason?: string;
    apprRejectCommentMtsn?: number;
}