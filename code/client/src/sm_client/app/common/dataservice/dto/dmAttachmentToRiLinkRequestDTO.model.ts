import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
export interface DmAttachmentToRiLinkRequestDTO extends BaseRequestDTO {
    risn?: number;
    dmDocument?: DmDocument;
}