import { BaseDTO } from '../dto/baseDTO.model';
import { GtTransactionInFromSupplierDTO } from '../dto/gtTransactionInFromSupplierDTO.model';
export interface GetTransactionInFromSupplierListResponseDTO extends BaseDTO {
    transactionList?: GtTransactionInFromSupplierDTO[];
}