import { AttachmentRequestDTO } from "./attachmentRequestDTO.model";
import { BaseDTO } from "./baseDTO.model";



export interface AttachmentCopyRequestDTO  {
     copyFromAttachmentDTO?: AttachmentRequestDTO;
     copyToAttachmentDTO?:  AttachmentRequestDTO;
}