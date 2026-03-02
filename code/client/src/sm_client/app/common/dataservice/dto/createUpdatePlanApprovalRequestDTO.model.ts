import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GPlanAppr } from '../domain/gPlanAppr.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
import { WorkOrderOperationStepModifiedResponseDTO } from '../dto/workOrderOperationStepModifiedResponseDTO.model';
export interface CreateUpdatePlanApprovalRequestDTO extends BaseRequestDTO {
    approvalList?: GPlanAppr[];
    workOrderList?: string[];
    planNumber?: number;
    planRevision?: number;
    planApprovalStatus?: string;
    workOrder?: string;
    updatedChildWorkOrders?: GWorkOrders[];
    snSpecInstructionsResponse?: SnSpecInstructions;
    stepsChangedUnderLatestChangeEvent?: WorkOrderOperationStepModifiedResponseDTO[];
    screenName?: string;
    validatedApproverLoginId?: string;
}