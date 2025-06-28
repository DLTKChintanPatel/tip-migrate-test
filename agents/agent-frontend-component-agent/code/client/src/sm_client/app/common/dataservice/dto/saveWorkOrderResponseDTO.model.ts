import { BaseDTO } from '../dto/baseDTO.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { WorkOrderQueryResult } from '../dto/workOrderQueryResult.model';
import { WoOpStepResultTextDTO } from '../dto/woOpStepResultTextDTO.model';
import { WorkOrderManufacturingDTO } from '../dto/workOrderManufacturingDTO.model';
export interface SaveWorkOrderResponseDTO extends BaseDTO {
    workOrder?: GWorkOrders;
    workOrderQueryResult?: WorkOrderQueryResult[];
    routeCodeSn?: string;
    woOperationStepsList?: WoOpStepResultTextDTO[];
    workOrderManufacturingPlan?: WorkOrderManufacturingDTO;
}