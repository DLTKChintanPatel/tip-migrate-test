import { BaseRequestDTO } from '../dto/baseRequestDTO.model';
export interface ReassignApqRequestDTO extends BaseRequestDTO {
    apqsn?: number;
    reassignCommentText?: string| null;
    newApqWhoResp?: string;
    ccLoginId?: string;
    conditions?: string;
}