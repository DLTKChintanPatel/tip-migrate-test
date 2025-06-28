import { BaseDTO } from '../dto/baseDTO.model';
import { MaterialAllocationWorkOrderDTO } from '../dto/materialAllocationWorkOrderDTO.model';
export interface ActiveWorkOrderResponseDTO extends BaseDTO {
    workOrder?: MaterialAllocationWorkOrderDTO;
}