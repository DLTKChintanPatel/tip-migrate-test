import { BaseDTO } from '../dto/baseDTO.model';
import { AssignedSerialNumberForWorkOrderDTO } from '../dto/assignedSerialNumberForWorkOrderDTO.model';
export interface AssignedSerialNumberForWorkOrderResponseDTO extends BaseDTO {
    assignedSerialNumberList?: AssignedSerialNumberForWorkOrderDTO[];
    messageData?: string;
}