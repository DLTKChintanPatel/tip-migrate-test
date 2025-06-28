import { BaseDTO } from '../dto/baseDTO.model';
import { GtTransactionInFromCustomerDTO } from '../dto/gtTransactionInFromCustomerDTO.model';
export interface GetTransactionInFromCustomerListResponseDTO extends BaseDTO {
    transactionList?: GtTransactionInFromCustomerDTO[];
}