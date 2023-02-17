import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GtTransactionInTransferInDTO } from '../dto/gtTransactionInTransferInDTO.model';
export interface SaveGtTransactionInTransferInRequestDTO extends BaseRequestDTO {
    transactionList?: GtTransactionInTransferInDTO[];
    gtType?: string;
    stockRoom?: string;
    employee?: string;
    warningAccepted?: string[];
}