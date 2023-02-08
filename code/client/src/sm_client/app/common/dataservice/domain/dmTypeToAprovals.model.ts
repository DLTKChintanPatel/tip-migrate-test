import { DomainBase } from '../domain/domainBase.model';
export interface DmTypeToAprovals extends DomainBase {
    dmTypeToAprovalsPk?: number;
    dmTypeCode?: string;
    approvalGroup?: string;
    asmntOrder?: number;
    approvals?: string;
    notification?: string;
    businessUnit?: string;
    origBusinessUnit?: string;
}