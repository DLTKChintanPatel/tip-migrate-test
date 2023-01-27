import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { IMInventoryTransactionRecordDTO } from '../dto/iMInventoryTransactionRecordDTO.model';
export interface SplitInventoryItemTransactionInRequestDTO extends BaseRequestDTO {
    inventory?: IMInventoryTransactionRecordDTO;
    splitNumber?: number;
    partNumber?: string;
}