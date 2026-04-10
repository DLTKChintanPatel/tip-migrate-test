import { BaseDTO } from '../dto/baseDTO.model';
export interface WorkOrderNotesResponseDTO extends BaseDTO {
    text?: string;
    attachmentGrp?: number;
    notesMtsn?: number;
    workOrderRevision?: number;
}