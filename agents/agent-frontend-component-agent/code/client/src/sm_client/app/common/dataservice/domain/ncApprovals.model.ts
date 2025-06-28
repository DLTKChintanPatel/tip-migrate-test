import { DomainBase } from '../domain/domainBase.model';
export interface NcApprovals extends DomainBase {
    ncApprovalsPk?: number;
    ncType?: string;
    approvalGroup?: string;
    disposition?: string;
    asmntOrder?: number;
    applyToWa?: string;
    applyToPopup?: string;
    businessUnit?: string;
    locateCode?: string;
    dateModified?: string;
    whoModified?: string;
    minimumExtendedCost?: number;
    maximumExtendedCost?: number;
    isEdited?: string;
    isNew?: string;
    isDelete?: string;
}