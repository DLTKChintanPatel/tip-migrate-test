import { BaseDTO } from '../dto/baseDTO.model';
import { SfeBatchRecordsDTO } from '../dto/sfeBatchRecordsDTO.model';
import { SfeWorkOrderGroups } from '../domain/sfeWorkOrderGroups.model';
export interface GetSfeBatchRecordsResponseDTO extends BaseDTO {
    batchRecods?: SfeBatchRecordsDTO[];
    workOrderSerializable?: boolean;
    updatedGroup?: SfeWorkOrderGroups;
}