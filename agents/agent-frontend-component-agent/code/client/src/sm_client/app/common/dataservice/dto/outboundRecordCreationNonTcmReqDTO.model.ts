import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { OutboundRecordCreationNonTcmDTO } from '../dto/outboundRecordCreationNonTcmDTO.model';
export interface OutboundRecordCreationNonTcmReqDTO extends BaseRequestDTO {
    workOrder?: string;
    stepOrder?: number;
    transactionTypeId?: string;
    transactionQuantity?: number;
    transactionType?: string;
    transactionMaterialList?: OutboundRecordCreationNonTcmDTO[];
    hostMrpType?: string;
    lineNumber?: string;
}