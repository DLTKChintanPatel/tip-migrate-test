import { BaseDTO } from '../dto/baseDTO.model';
import { GtTransactionInByEmployeeRequestDTO } from '../dto/gtTransactionInByEmployeeRequestDTO.model';
export interface GetTransactionInByEmployeeListResponseDTO extends BaseDTO {
    transactionList?: GtTransactionInByEmployeeRequestDTO[];
}