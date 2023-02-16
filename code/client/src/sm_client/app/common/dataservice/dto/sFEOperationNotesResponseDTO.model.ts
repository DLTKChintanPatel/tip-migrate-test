import { BaseDTO } from '../dto/baseDTO.model';
export interface SFEOperationNotesResponseDTO extends BaseDTO {
    text?: string;
    attachmentGrp?: number;
}