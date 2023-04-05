import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { AttachmentRequestDTO } from '../dto/attachmentRequestDTO.model';
import { BaseReportDTO } from '../dto/baseReportDTO.model';
export interface EmailWithAttachmentSendDTO extends BaseRequestDTO {
    attachmentInfo?: AttachmentRequestDTO;
    emailInfo?: BaseReportDTO;
}