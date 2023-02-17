import { BaseDTO } from '../dto/baseDTO.model';
import { OperationStepBatchDTO } from '../dto/operationStepBatchDTO.model';
export interface GetGroupManagementWoListResponseDTO extends BaseDTO {
    groupListing?: OperationStepBatchDTO[];
}