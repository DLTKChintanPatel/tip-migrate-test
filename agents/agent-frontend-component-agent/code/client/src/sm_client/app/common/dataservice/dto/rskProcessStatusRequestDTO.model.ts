import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
import { RskAppr } from '../domain/rskAppr.model';
export interface RskProcessStatusRequestDTO extends BaseRequestDTO {
    rsksn?: number;
    conditions?: string;
    reassignRskRecord?: boolean;
    reassignTo?: string;
    reassignToCcLoginId?: string;
    reassignCommentText?: string;
    reassignCommentAttachmentGrp?: number;
    approvalOrLoginId?: string;
    rskApprList?: RskAppr[];
}