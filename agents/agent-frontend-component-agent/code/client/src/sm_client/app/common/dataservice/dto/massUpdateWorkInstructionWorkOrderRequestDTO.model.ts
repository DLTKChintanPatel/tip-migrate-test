import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
export interface MassUpdateWorkInstructionWorkOrderRequestDTO extends BaseRequestDTO {
    workOrderList?: GWorkOrders[];
    specificInstruction?: SnSpecInstructions;
    changeEventParentWorkOrder?: string;
}