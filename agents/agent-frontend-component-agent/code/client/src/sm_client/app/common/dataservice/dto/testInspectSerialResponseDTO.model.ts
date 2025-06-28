import { BaseDTO } from '../dto/baseDTO.model';
import { GSerialAssign } from '../domain/gSerialAssign.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
export interface TestInspectSerialResponseDTO extends BaseDTO {
    gSerialAssign?: GSerialAssign;
    gWorkOrders?: GWorkOrders;
}