import { BaseDTO } from '../dto/baseDTO.model';
import { GRouteOperationSteps } from '../domain/gRouteOperationSteps.model';
import { GRouteCode } from '../domain/gRouteCode.model';
export interface RoutingStepRelationResponseDTO extends BaseDTO {
    operationSteps?: GRouteOperationSteps[];
    gRouteCode?: GRouteCode;
}