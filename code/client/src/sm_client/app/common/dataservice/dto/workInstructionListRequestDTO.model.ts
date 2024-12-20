import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WorkInstructionListRequestDTO extends BaseRequestDTO {
    operationCode?: string;
    partNumber?: string;
    partRevision?: string;
    workOrder?: string;
    businessUnit?: string;
    stepOrder?: number;
    stepOrderSub?: number;
    routeCode?: string;
    routeNumber?: number;
    planNumber?: number;
    planRevision?: number;
    opcodeRevision?: number;
    manageByRoute?: boolean;
    goperationHistPk?: number;
}