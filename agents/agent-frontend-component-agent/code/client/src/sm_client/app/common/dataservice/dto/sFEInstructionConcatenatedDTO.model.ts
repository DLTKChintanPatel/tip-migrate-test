import { AttachmentResponseDTO } from '../dto/attachmentResponseDTO.model';
export interface SFEInstructionConcatenatedDTO {
    memoText?: string;
    visableAttatchment?: AttachmentResponseDTO[];
    attatchmentGrp?: number[];
}