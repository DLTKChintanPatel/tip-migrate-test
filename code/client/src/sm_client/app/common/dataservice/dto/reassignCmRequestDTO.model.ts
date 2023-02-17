import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ReassignCmRequestDTO extends BaseRequestDTO {
    cmsn?: number;
    reassignCommentText?: string;
    newCmWhoResp?: string;
    ccLoginId?: string;
    conditions?: string;
}