import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface GetInventoryRecordForTransactionOutRequestDTO extends BaseRequestDTO {
    inventoryItemNumber?: string;
    workOrder?: string;
    transactionType?: string;
    partNumber?: string;
}