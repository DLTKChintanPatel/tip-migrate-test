import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GRouteCode } from '../domain/gRouteCode.model';
import { GRouteOperationSteps } from '../domain/gRouteOperationSteps.model';
export interface RoutingUpdateRequestDTO extends BaseRequestDTO {
    isNew?: boolean;
    routeCode?: GRouteCode;
    operationSteps?: GRouteOperationSteps[];
}