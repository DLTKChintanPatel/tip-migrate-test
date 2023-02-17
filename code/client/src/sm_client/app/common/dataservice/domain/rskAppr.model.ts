import { DomainBase } from '../domain/domainBase.model';
export interface RskAppr extends DomainBase {
    rskApprPk?: number;
    rsksn?: number;
    presp?: string;
    revision?: string;
    datetimeAppr?: string;
    approvedby?: string;
    approvalStatus?: string;
    asmntOrder?: number;
    businessUnit?: string;
    linkedApprGroup?: string;
}