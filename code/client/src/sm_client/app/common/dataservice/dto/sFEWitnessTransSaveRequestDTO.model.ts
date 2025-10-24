
export interface SFEWitnessTransSaveRequestDTO {
    workOrder?: string;
    businessUnit?: string;
    operationCode?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    serialNums?: string[];
    quantity?: number;
    witnessId?: string;
    witnessCommentMtsn?: number;
    witnessComments?: string;
    attachmentGroup?: number;
    operationStatus?: string;
    partNumber?: string;
    auditTrailRevision?: number;
    whoModifiedStep?: string;
}