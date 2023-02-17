import { BaseDTO } from '../dto/baseDTO.model';
import { GtTransactionInFromTransferDTO } from '../dto/gtTransactionInFromTransferDTO.model';
export interface GetTransactionInFromTransferListResponseDTO extends BaseDTO {
    transactionList?: GtTransactionInFromTransferDTO[];
}