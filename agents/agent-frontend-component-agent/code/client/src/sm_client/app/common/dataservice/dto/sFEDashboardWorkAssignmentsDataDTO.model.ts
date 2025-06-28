import { BaseDTO } from '../dto/baseDTO.model';
export interface SFEDashboardWorkAssignmentsDataDTO extends BaseDTO {
    workOrderOperationStepsPk?: number;
    operator?: string;
    operationCode?: string;
    partNumber?: string;
    workOrder?: string;
    skillsRequired?: string;
    workCenter?: string;
    dateCompletionSchedule?: Date;
    sfePriority?: string;
    orderQty?: number;
    stepOrderDesc?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    prioritySequence?: number;
    operationType?: string;
    businessUnit?: string;
}