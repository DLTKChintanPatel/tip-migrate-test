import { BaseDTO } from '../dto/baseDTO.model';
export interface DmCreateAttachmentWithoutContentDTO extends BaseDTO {
    filename?: string;
    businessUnit?: string;
    documentStoredAs?: string;
    docAuthor?: string;
    owner?: string;
    autoFillTitle?: string;
    autoSaveDoc?: string;
    autoProcessFromWe?: string;
    autoReleaseDoc?: string;
    dmrsn?: number;
}