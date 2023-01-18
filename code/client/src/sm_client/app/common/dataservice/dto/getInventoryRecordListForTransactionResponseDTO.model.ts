import { BaseDTO } from '../dto/baseDTO.model';
import { IMInventoryTransactionRecordDTO } from '../dto/iMInventoryTransactionRecordDTO.model';
import { GetInventoryRecordForTransactionOutResponseDTO } from '../dto/getInventoryRecordForTransactionOutResponseDTO.model';
export interface GetInventoryRecordListForTransactionResponseDTO extends BaseDTO {
    validInventoryList?: IMInventoryTransactionRecordDTO[];
    invalidInventoryList?: GetInventoryRecordForTransactionOutResponseDTO[];
}