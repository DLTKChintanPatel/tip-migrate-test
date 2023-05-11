import { BaseDTO } from '../dto/baseDTO.model';
import { GWorkOrderOperationSteps } from '../domain/gWorkOrderOperationSteps.model';
export interface GworkOrderOperationStepListResponseDTO extends BaseDTO {
    woOpStepList?: GWorkOrderOperationSteps[];
}