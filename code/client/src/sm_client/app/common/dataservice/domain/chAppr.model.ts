import { DomainBase } from '../domain/domainBase.model';
export interface ChAppr extends DomainBase {
    chApprPk?: number;
    chsn?: number;
    presp?: string;
    revision?: string;
    businessUnit?: string;
    asmntOrder?: number;
    approvedby?: string;
    datetimeAppr?: string;
    approvalStatus?: string;
    linkedApprGroup?: string;
    apprRejectReason?: string;
    apprRejectCommentMtsn?: number;
}