import { DomainBase } from '../domain/domainBase.model';
export interface CaAppr extends DomainBase {
    caApprPk?: number;
    casn?: number;
    presp?: string;
    revision?: string;
    datetimeAppr?: string;
    approvedby?: string;
    approvalStatus?: string;
    asmntOrder?: number;
    businessUnit?: string;
    linkedApprGroup?: string;
    apprRejectReason?: string;
    apprRejectCommentMtsn?: number;
}