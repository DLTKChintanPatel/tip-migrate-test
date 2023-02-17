import { BaseDTO } from '../dto/baseDTO.model';
import { OperationStepBatchDTO } from '../dto/operationStepBatchDTO.model';
export interface GetAllOpenGroupsResponseDTO extends BaseDTO {
    groupListingRecords?: OperationStepBatchDTO[];
}