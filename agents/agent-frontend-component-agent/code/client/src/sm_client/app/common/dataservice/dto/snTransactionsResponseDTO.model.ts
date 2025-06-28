import { BaseDTO } from '../dto/baseDTO.model';
import { SnTransactionsDTO } from '../dto/snTransactionsDTO.model';
export interface SnTransactionsResponseDTO extends BaseDTO {
    snTransHist?: SnTransactionsDTO[];
}