import { AttachmentRequestDTO } from '../dto/attachmentRequestDTO.model';
export interface CombineAttachmentRequestDTO {
    attachListToCombine?: AttachmentRequestDTO[];
    destBusinessUnit?: string;
    destModuleType?: string;
}