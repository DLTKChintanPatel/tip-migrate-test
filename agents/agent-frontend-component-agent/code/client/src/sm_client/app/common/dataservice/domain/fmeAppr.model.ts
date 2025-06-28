import { DomainBase } from '../domain/domainBase.model';
export interface FmeAppr extends DomainBase {
    fmeApprPk?: number;
    fmesn?: number;
    presp?: string;
    revision?: string;
    datetimeAppr?: string;
    approvedby?: string;
    approvalStatus?: string;
    asmntOrder?: number;
    businessUnit?: string;
    linkedApprGroup?: string;
}