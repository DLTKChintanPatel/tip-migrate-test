import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { OperationStepForFilter } from '../domain/operationStepForFilter.model';
export interface GetManufacturingPlanReportRequestDTO extends BaseRequestDTO {
    planNumber?: number;
    planRevision?: number;
    isWasReport?: boolean;
    printSpecificInsDetail?: boolean;
    printOpCodeDetail?: boolean;
    printRoutingDetail?: boolean;
    printSumRoutingList?: boolean;
    printPlanApprovals?: boolean;
    printPlanHeader?: boolean;
    printSumPlanApprovals?: boolean;
    selectedRouteOpSteps?: OperationStepForFilter[];
    includeAttachments?: boolean;
    includeGraphicImage?: boolean;
}