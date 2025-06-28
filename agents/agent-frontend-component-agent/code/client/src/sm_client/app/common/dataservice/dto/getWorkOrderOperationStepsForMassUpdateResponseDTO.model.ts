import { BaseDTO } from '../dto/baseDTO.model';
import { WoOpStepResultDTO } from '../dto/woOpStepResultDTO.model';
export interface GetWorkOrderOperationStepsForMassUpdateResponseDTO extends BaseDTO {
    workOrderOperationStepList?: WoOpStepResultDTO[];
}