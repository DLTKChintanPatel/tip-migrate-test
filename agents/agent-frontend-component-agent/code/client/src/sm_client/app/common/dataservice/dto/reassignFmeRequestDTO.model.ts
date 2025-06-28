import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ReassignFmeRequestDTO extends BaseRequestDTO {
    fmesn?: number;
    reassignCommentText?: string;
    newFmeWhoResp?: string;
    ccLoginId?: string;
    conditions?: string;
}