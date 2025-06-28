import { BaseDTO } from '../dto/baseDTO.model';
import { TCMInventoryRecordDTO } from '../dto/tCMInventoryRecordDTO.model';
export interface TCMInventoryListResponseDTO extends BaseDTO {
    inventoryRecords?: TCMInventoryRecordDTO[];
}