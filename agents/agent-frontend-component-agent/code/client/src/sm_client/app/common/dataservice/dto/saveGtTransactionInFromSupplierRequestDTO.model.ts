import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtTransactionInFromSupplierDTO } from '../dto/gtTransactionInFromSupplierDTO.model';
export interface SaveGtTransactionInFromSupplierRequestDTO extends BaseRequestDTO {
    transactionList?: GtTransactionInFromSupplierDTO[];
    gtType?: string;
    stockRoom?: string;
    employee?: string;
    warningAccepted?: string[];
}