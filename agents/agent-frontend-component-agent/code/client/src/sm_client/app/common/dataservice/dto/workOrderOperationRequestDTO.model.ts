import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WorkOrderOperationRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    routeRev?: number;
    partNumber?: string;
    planNumber?: number;
    planRevision?: number;
    checkChangeEventNumber?: boolean;
    changeEventNumber?: number;
}