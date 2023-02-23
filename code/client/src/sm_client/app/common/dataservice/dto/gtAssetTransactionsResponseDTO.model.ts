import { BaseDTO } from '../dto/baseDTO.model';
import { GtTransRecordDTO } from '../dto/gtTransRecordDTO.model';
export interface GtAssetTransactionsResponseDTO extends BaseDTO {
    records?: GtTransRecordDTO[];
}