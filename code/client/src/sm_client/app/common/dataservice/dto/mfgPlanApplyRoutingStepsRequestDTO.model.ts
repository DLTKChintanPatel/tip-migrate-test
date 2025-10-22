import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GRouteCode } from '../domain/gRouteCode.model';
import { GRouteOperationSteps } from '../domain/gRouteOperationSteps.model';
export interface MfgPlanApplyRoutingStepsRequestDTO extends BaseRequestDTO {
    planNumber?: number;
    planRevision?: number;
    routingRevision?: string;
    specInstSn?: number;
    operationCode?: string;
    routeCode?: GRouteCode;
    operationSteps?: GRouteOperationSteps[];
    initOperationSteps?: GRouteOperationSteps[];
    forceCloneOperationList?: string[];
    overwritePlanAlternate?: boolean;
    copyAsHostForNonMatchingStepsFromHost?: string;
    nonMatchingStepsFromHost?: GRouteOperationSteps[];
    useHistory?: boolean;
}