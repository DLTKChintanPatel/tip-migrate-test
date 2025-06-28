import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ApqApprovalCommentsAttachRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    commentsMtsn?: number;
    attachGrp?: number;
    commentsText?: string;
}