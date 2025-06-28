import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GOperation } from '../domain/gOperation.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
import { GRouteCode } from '../domain/gRouteCode.model';
import { GManufacturingPlan } from '../domain/gManufacturingPlan.model';
import { WorkOrderQueryResult } from '../dto/workOrderQueryResult.model';
export interface SavePlanApprovalCommentsRequestDTO extends BaseRequestDTO {
    approvalDescription?: string;
    planItem?: string;
    gOperation?: GOperation;
    snSpecInstructions?: SnSpecInstructions;
    gRouteCode?: GRouteCode;
    gManufacturingPlan?: GManufacturingPlan;
    gWorkOrder?: WorkOrderQueryResult;
}