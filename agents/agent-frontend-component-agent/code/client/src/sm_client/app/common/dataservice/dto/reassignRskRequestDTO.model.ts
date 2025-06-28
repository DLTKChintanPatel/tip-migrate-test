import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ReassignRskRequestDTO extends BaseRequestDTO {
    rsksn?: number;
    reassignCommentText?: string;
    newRskWhoResp?: string;
    ccLoginId?: string;
    conditions?: string;
}