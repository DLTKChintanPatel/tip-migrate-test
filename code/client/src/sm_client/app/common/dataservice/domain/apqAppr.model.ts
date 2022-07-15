import { DomainBase } from '../domain/domainBase.model';
export interface ApqAppr extends DomainBase {
    apqApprPk?: number;
    apqsn?: number;
    presp?: string;
    revision?: string;
    datetimeAppr?: string;
    approvedby?: string;
    approvalStatus?: string;
    asmntOrder?: number;
    businessUnit?: string;
    linkedApprGroup?: string;
}