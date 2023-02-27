import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface RskApprovalCommentsAttachRequestDTO extends BaseRequestDTO {
    rsksn?: number;
    commentsMtsn?: number;
    attachGrp?: number;
    commentsText?: string;
}