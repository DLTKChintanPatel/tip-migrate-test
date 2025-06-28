import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmApprovalCommentsAttachRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    commentsMtsn?: number;
    attachGrp?: number;
    commentsText?: string;
}