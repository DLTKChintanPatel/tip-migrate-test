import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface FmeApprovalCommentsAttachRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    commentsMtsn?: number;
    attachGrp?: number;
    commentsText?: string;
}