import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { FmeAppr } from '../domain/fmeAppr.model';
export interface FmeProcessStatusRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    conditions?: string;
    reassignFmeRecord?: boolean;
    reassignTo?: string;
    reassignToCcLoginId?: string;
    reassignCommentText?: string;
    reassignCommentAttachmentGrp?: number;
    approvalOrLoginId?: string;
    fmeApprList?: FmeAppr[];
    userAcceptedAllWarnings?: boolean;
}