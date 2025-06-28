import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GWorkOrders } from "../domain/gWorkOrders.model";
import { WorkOrderQueryResult } from "../dto/workOrderQueryResult.model";
import { GWorkOrderOperationStepsDTO } from "../dto/GWorkOrderOperationStepsDTO.model"

export interface WorkInstChangeEventResponseDTO extends BaseRequestDTO {
    WorkOrderQueryResult?: WorkOrderQueryResult;
    opSteps?: GWorkOrderOperationStepsDTO;
    approvedWorkOrders?: GWorkOrders;
}