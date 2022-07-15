import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { ApqAppr } from '../domain/apqAppr.model';
export interface ApqProcessStatusRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    conditions?: string;
    reassignApqRecord?: boolean;
    reassignTo?: string;
    reassignToCcLoginId?: string;
    reassignCommentText?: string;
    reassignCommentAttachmentGrp?: number;
    approvalOrLoginId?: string;
    apqApprList?: ApqAppr[];
}