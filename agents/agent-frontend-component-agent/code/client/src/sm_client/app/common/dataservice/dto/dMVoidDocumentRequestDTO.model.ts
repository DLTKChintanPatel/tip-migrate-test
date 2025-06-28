import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
export interface DMVoidDocumentRequestDTO extends BaseRequestDTO {
    dmDocument?: DmDocument;
    commentText?: string;
    attachmentGrp?: number;
}