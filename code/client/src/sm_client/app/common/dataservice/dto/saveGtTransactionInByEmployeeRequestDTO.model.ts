import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtTransactionInByEmployeeRequestDTO } from '../dto/gtTransactionInByEmployeeRequestDTO.model';
export interface SaveGtTransactionInByEmployeeRequestDTO extends BaseRequestDTO {
    transactionList?: GtTransactionInByEmployeeRequestDTO[];
    gtType?: string;
    stockRoom?: string;
    employee?: string;
    warningAccepted?: string[];
}