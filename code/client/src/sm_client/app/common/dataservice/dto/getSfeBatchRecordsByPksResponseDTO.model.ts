import { BaseDTO } from '../dto/baseDTO.model';
import { SfeBatchRecords } from '../domain/sfeBatchRecords.model';
export interface GetSfeBatchRecordsByPksResponseDTO extends BaseDTO {
    batchRecords?: SfeBatchRecords[];
}