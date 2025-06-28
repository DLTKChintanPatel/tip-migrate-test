import { DomainBase } from '../domain/domainBase.model';
export interface ChApprovals extends DomainBase {
    chApprovalsPk?: number;
    chType?: string;
    groupId?: string;
    asmntOrder?: number;
    businessUnit?: string;
    origBusinessUnit?: string;
}