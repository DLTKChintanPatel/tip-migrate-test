import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WorkinstructionListForWorkOrderRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    planNumber?: number;
    planRevision?: number;
}