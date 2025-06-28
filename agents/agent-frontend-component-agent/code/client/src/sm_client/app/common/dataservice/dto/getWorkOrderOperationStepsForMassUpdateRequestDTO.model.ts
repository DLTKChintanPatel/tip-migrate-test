import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetWorkOrderOperationStepsForMassUpdateRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    operationCode?: string;
    stepOrder?: string;
    stepOrderSub?: string;
    routeRev?: number;
    fromRoutingScreen?: boolean;
    planNumber?: number;
    planRevision?: number;
    forChangeEventMassUpdate?: boolean;
}