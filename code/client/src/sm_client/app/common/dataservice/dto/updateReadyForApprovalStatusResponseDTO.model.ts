import { GManufacturingPlan } from '../domain/gManufacturingPlan.model';
import { GOperation } from '../domain/gOperation.model';
import { GPlanAppr } from '../domain/gPlanAppr.model';
import { GRouteCode } from '../domain/gRouteCode.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { SnSpecInstructions } from '../domain/snSpecInstructions.model';
import { BaseDTO } from '../dto/baseDTO.model';
import { WorkOrderOperationStepModifiedResponseDTO } from './workOrderOperationStepModifiedResponseDTO.model';

export interface UpdateReadyForApprovalStatusResponseDTO extends BaseDTO {
    gManufacturingPlanResponse? : GManufacturingPlan;
    gRouteCodeResponse?: GRouteCode;
    gOperationResponse?: GOperation;
    snSpecInstructionsResponse?: SnSpecInstructions;
    gPlanApprResponse?: GPlanAppr;
    gWorkOrderResponse?: GWorkOrders;
    opCodesNotInRouting?: string[];
    updatedChildWorkOrders?: GWorkOrders[];
    stepsChangedUnderLatestChangeEvent?: WorkOrderOperationStepModifiedResponseDTO[];
    workOrderList?: string[];
}
