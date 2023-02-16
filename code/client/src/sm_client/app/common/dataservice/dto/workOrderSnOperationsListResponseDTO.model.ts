import { BaseDTO } from '../dto/baseDTO.model';
import { WorkOrderSnOperationsDTO } from '../dto/workOrderSnOperationsDTO.model';
export interface WorkOrderSnOperationsListResponseDTO extends BaseDTO {
    snOperationList?: WorkOrderSnOperationsDTO[];
}