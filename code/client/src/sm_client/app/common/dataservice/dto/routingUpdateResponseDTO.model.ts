import { BaseDTO } from '../dto/baseDTO.model';
import { GRouteCode } from '../domain/gRouteCode.model';
import { GRouteOperationSteps } from '../domain/gRouteOperationSteps.model';
import { GManufacturingPlan } from '../domain/gManufacturingPlan.model';
import { ManufacturingPlanDTO } from '../dto/manufacturingPlanDTO.model';
export interface RoutingUpdateResponseDTO extends BaseDTO {
    routeCode?: GRouteCode;
    operationSteps?: GRouteOperationSteps[];
    duplicatePlanDetails?: GManufacturingPlan;
    updatedPlan?: ManufacturingPlanDTO;
}