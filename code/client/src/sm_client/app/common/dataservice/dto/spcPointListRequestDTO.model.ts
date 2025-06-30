import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SpcPointListRequestDTO extends BaseRequestDTO {
    sessionSn?: number;
    critSn?: number[];
    workOrder?: string;
    receiverNum?: string;
    partNumber?: string;
    partRevision?: string;
    operationCode?: string;
    machine?: string;
    sessionDate?: string;
    employee?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    critCode?: string;
    showSessionUptoDate?: string;
}