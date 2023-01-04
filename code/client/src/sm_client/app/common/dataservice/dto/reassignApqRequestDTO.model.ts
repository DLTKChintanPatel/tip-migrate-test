import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ReassignApqRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    reassignCommentText?: string;
    newApqWhoResp?: string;
    ccLoginId?: string;
    conditions?: string;
}