import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SpcSubgroupListRequestDTO extends BaseRequestDTO {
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
    workCenter?: string;
    showSessionUptoDate?: string;
}