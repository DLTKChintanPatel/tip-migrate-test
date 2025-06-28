import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { DmCreateAttachmentWithoutContentDTO } from '../dto/dmCreateAttachmentWithoutContentDTO.model';
import { DmDocument } from '../domain/dmDocument.model';
export interface DmCreateRequestDTO extends BaseRequestDTO {
    dmType?: string;
    docRev?: string;
    documentRevision?: string;
    uploadedAttachmentList?: DmCreateAttachmentWithoutContentDTO[];
    dmDocument?: DmDocument;
}