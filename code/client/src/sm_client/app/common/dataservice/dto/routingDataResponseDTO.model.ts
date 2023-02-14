import { BaseDTO } from '../dto/baseDTO.model';
import { GRouteCode } from '../domain/gRouteCode.model';
import { GRouteOperationSteps } from '../domain/gRouteOperationSteps.model';
export interface RoutingDataResponseDTO extends BaseDTO {
    routeCode?: GRouteCode;
    operationSteps?: GRouteOperationSteps[];
}