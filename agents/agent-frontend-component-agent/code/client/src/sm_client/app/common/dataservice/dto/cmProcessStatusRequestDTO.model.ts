import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface CmProcessStatusRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    conditions?: string;
    reassignCmRecord?: boolean;
    reassignTo?: string;
    reassignToCcLoginId?: string;
    reassignCommentText?: string;
    reassignCommentAttachmentGrp?: number;
    approvalOrLoginId?: string;
    cmWhoResp?: string;
    forceLoginidUse?: boolean;
    isCreateApprovalGroup?: boolean;
}