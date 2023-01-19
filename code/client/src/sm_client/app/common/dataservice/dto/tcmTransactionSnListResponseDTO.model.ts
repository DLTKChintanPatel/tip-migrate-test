import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface TcmTransactionSnListResponseDTO extends BaseRequestDTO {
    transactionSnList?: number[];
    transactionPkList?: number[];
    invalidInventoryItems?: string[];
    transactionOutSnList?: number[];
}