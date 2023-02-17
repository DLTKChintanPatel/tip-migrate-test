import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SFEUpdateOperationNotesRequestDTO extends BaseRequestDTO {
    stepSn?: number;
    text?: string;
    stepOrderAttachmentGrp?: number;
}