import { UpdateWorkOrderOperationStepsRequestDTO } from '../dto/updateWorkOrderOperationStepsRequestDTO.model';
import { WorkOrderOperationRequestDTO } from '../dto/workOrderOperationRequestDTO.model';
export interface WoOperationStepUpdateRequestDTO {
    workOrderOperationStep?: UpdateWorkOrderOperationStepsRequestDTO;
    workOrderOperationRequest?: WorkOrderOperationRequestDTO;
}