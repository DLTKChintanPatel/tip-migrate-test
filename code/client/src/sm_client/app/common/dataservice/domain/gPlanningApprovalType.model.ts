import { TipBooleanType, TipRStatus } from "../../../types/tipBasicTypes";

export interface GPlanningApprovalType {
    gPlanningApprovalTypePk?: number;
    planningApprovalType?: string;
    planningApprovalDesc?: string;
    rStatus?: TipRStatus;
    businessUnit?: string;
    whoModified?: string;
    dateModified?: string;
    requireCompleteCm?: TipBooleanType;
    sendEmailAtStatusWaiting?: TipBooleanType;
    activateParallelEmail?: TipBooleanType;
    mfgPlanNotiTemplt?: string;
    workOrderNotiTemplt?: string;
}