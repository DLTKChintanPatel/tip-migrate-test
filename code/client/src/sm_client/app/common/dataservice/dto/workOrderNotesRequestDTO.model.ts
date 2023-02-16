import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface WorkOrderNotesRequestDTO extends BaseRequestDTO {
    workOrder?: string;
    text?: string;
    attachmentGrp?: number;
}