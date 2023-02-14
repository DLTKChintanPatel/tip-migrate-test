import { DomainBase } from '../domain/domainBase.model';
export interface CmAppr extends DomainBase {
    cmApprPk?: number;
    cmsn?: number;
    presp?: string;
    revision?: string;
    datetimeAppr?: string;
    approvedby?: string;
    approvalStatus?: string;
    asmntOrder?: number;
    businessUnit?: string;
    linkedApprGroup?: string;
}