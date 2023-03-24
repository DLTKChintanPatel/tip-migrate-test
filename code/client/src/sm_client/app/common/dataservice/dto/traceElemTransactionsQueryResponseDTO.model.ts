import { BaseDTO } from '../dto/baseDTO.model';
import { TraceElemTransactionsQueryResponseObj } from '../dto/traceElemTransactionsQueryResponseObj.model';
export interface TraceElemTransactionsQueryResponseDTO extends BaseDTO {
    traceElementTransactionsList?: TraceElemTransactionsQueryResponseObj[];
}