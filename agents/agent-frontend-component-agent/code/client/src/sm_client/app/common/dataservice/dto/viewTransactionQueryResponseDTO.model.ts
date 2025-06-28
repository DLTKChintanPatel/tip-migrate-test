import { BaseDTO } from '../dto/baseDTO.model';
import { ViewTransactionDTO } from '../dto/viewTransactionDTO.model';
export interface ViewTransactionQueryResponseDTO extends BaseDTO {
    transactionList?: ViewTransactionDTO[];
}