import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetSfeBatchesByPksRequestDTO extends BaseRequestDTO {
    batchRecordPks?: number[];
}