import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GetInventoryRecordForTransactionOutRequestDTO } from '../dto/getInventoryRecordForTransactionOutRequestDTO.model';
export interface GetInventoryRecordListForTransactionRequestDTO extends BaseRequestDTO {
    recordsToFetchInventoryList?: GetInventoryRecordForTransactionOutRequestDTO[];
    transactionType?: string;
}