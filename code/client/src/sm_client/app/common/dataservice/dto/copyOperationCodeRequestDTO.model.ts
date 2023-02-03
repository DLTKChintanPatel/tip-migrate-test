
export interface CopyOperationCodeRequestDTO {
    businessUnit?: string;
    oldOperationCode?: string;
    newOperationCode?: string;
    newOperationCodeDesc?: string;
    newPlanNumber?: number;
    newPlanRevision?: number;
    newPlanApprovalStatus?: string;
    oldPlanNumber?: number;
    oldPlanRevision?: number;
}