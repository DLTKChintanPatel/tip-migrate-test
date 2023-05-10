import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GWorkOrders } from '../domain/gWorkOrders.model';
import { GRouteOperationSteps } from '../domain/gRouteOperationSteps.model';
import { GWorkOrderOperationSteps } from '../domain/gWorkOrderOperationSteps.model';
export interface CopyStepsToWorkOrderRequestDTO extends BaseRequestDTO {
    workOrder?: GWorkOrders;
    copyStepsFrom?: string;
    routeStepsToCopy?: GRouteOperationSteps[];
    initRouteStepsToCopy?: GRouteOperationSteps[];
    woStepsToCopy?: GWorkOrderOperationSteps[];
    initWoStepsToCopy?: GWorkOrderOperationSteps[];
    copyAsHostForNonMatchingStepsFromHost?: string;
}