import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface SaveRiCommentRequestDTO extends BaseRequestDTO {
    risn?: number;
    auditCommentsText?: string;
    auditCommentsMtsn?: number;
    businessUnit?: string;
}