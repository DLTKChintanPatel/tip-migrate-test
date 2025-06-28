import { GWorkOrders } from '../domain/gWorkOrders.model';
import { WoOpStepResultTextDTO } from '../dto/woOpStepResultTextDTO.model';
export interface SaveWorkOrderDataRequestDTO {
    businessUnit?: string;
    isNew?: boolean;
    skipSpecificRouting?: boolean;
    specificRoutingInit?: boolean;
    workOrderRecord?: GWorkOrders;
    woOperationStepsList?: WoOpStepResultTextDTO[];
    initWoOperationStepsList?: WoOpStepResultTextDTO[];
    priority?: string;
    cloneInstructions?: boolean;
    fromSfeWorkInstructionScreen?: boolean;
}