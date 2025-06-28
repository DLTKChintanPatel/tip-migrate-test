import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { GSnTransactions } from '../domain/gSnTransactions.model';
export interface UpdateSnTransactionRecordRequestDTO extends BaseRequestDTO {
    transactionRecord?: GSnTransactions;
    sendEmailNotification?: boolean;
    upperLevelWorkOrderPartNumber?: string;
    totalRequiredQuantity?: number;
    issuedQuantity?: number;
    workOrder?: string;
    project?: string;
    lowerLevelPartNumber?: string;
}