import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtTransactionInFromCustomerDTO } from '../dto/gtTransactionInFromCustomerDTO.model';
export interface SaveGtTransactionInFromCustomerRequestDTO extends BaseRequestDTO {
    transactionList?: GtTransactionInFromCustomerDTO[];
    gtType?: string;
    stockRoom?: string;
    employee?: string;
    warningAccepted?: string[];
}