import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GLotTransactions } from '../domain/gLotTransactions.model';
export interface UpdateLotTransactionRecordRequestDTO extends BaseRequestDTO {
    transactionRecord?: GLotTransactions;
    sendEmailNotification?: boolean;
    upperLevelWorkOrderPartNumber?: string;
    totalRequiredQuantity?: number;
    issuedQuantity?: number;
    workOrder?: string;
    project?: string;
    lowerLevelPartNumber?: string;
}